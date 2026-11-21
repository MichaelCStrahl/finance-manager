import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import {
  Animated,
  Dimensions,
  PanResponder,
  type GestureResponderHandlers,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

import { shouldDismissSheet } from '@/src/shared/components/app-bottom-sheet/helpers/should-dismiss-sheet'

type ModalAnimationType = 'slide' | 'none'

export type AppBottomSheetViewModelParams = {
  visible: boolean
  onClose: () => void
  title?: string
  children: ReactNode
}

export type AppBottomSheetViewModel = {
  visible: boolean
  onClose: () => void
  children: ReactNode
  title: string
  sheetPaddingBottom: number
  sheetTranslateY: Animated.Value
  backdropOpacity: Animated.Value
  dragPanHandlers: GestureResponderHandlers
  modalAnimationType: ModalAnimationType
}

export const useAppBottomSheetViewModel = ({
  visible,
  onClose,
  title,
  children,
}: AppBottomSheetViewModelParams): AppBottomSheetViewModel => {
  const insets = useSafeAreaInsets()
  const sheetTranslateY = useRef(new Animated.Value(0)).current
  const backdropOpacity = useRef(new Animated.Value(1)).current
  const onCloseRef = useRef(onClose)
  const [modalAnimationType, setModalAnimationType] =
    useState<ModalAnimationType>('slide')
  const [shouldCloseWithoutSlide, setShouldCloseWithoutSlide] = useState(false)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!visible) {
      return
    }

    setModalAnimationType('slide')
    setShouldCloseWithoutSlide(false)
    sheetTranslateY.setValue(0)
    backdropOpacity.setValue(1)
  }, [visible, sheetTranslateY, backdropOpacity])

  useEffect(() => {
    if (!shouldCloseWithoutSlide) {
      return
    }

    if (modalAnimationType !== 'none') {
      return
    }

    setShouldCloseWithoutSlide(false)
    onCloseRef.current()
  }, [shouldCloseWithoutSlide, modalAnimationType])

  const dragPanHandlers = useMemo(() => {
    const dismissSheet = () => {
      const dismissDistance = Dimensions.get('window').height

      Animated.parallel([
        Animated.timing(sheetTranslateY, {
          toValue: dismissDistance,
          duration: 180,
          useNativeDriver: true,
        }),
        Animated.timing(backdropOpacity, {
          toValue: 0,
          duration: 180,
          useNativeDriver: true,
        }),
      ]).start(({ finished }) => {
        if (!finished) {
          return
        }

        // Modal must re-render with animationType="none" before visible=false,
        // otherwise the backdrop still plays the native slide-out.
        setModalAnimationType('none')
        setShouldCloseWithoutSlide(true)
      })
    }

    const restoreSheet = () => {
      Animated.parallel([
        Animated.spring(sheetTranslateY, {
          toValue: 0,
          useNativeDriver: true,
          bounciness: 0,
          speed: 20,
        }),
        Animated.timing(backdropOpacity, {
          toValue: 1,
          duration: 120,
          useNativeDriver: true,
        }),
      ]).start()
    }

    const panResponder = PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_event, gestureState) => {
        return Math.abs(gestureState.dy) > 2
      },
      onPanResponderMove: (_event, gestureState) => {
        if (gestureState.dy < 0) {
          sheetTranslateY.setValue(0)
          backdropOpacity.setValue(1)
          return
        }

        sheetTranslateY.setValue(gestureState.dy)

        const dismissDistance = Dimensions.get('window').height
        const nextOpacity = 1 - gestureState.dy / dismissDistance

        if (nextOpacity < 0) {
          backdropOpacity.setValue(0)
          return
        }

        backdropOpacity.setValue(nextOpacity)
      },
      onPanResponderRelease: (_event, gestureState) => {
        const shouldDismiss = shouldDismissSheet({
          translationY: gestureState.dy,
          velocityY: gestureState.vy,
        })

        if (shouldDismiss) {
          dismissSheet()
          return
        }

        restoreSheet()
      },
      onPanResponderTerminate: () => {
        restoreSheet()
      },
    })

    return panResponder.panHandlers
  }, [sheetTranslateY, backdropOpacity])

  return {
    visible,
    onClose,
    children: visible ? children : null,
    title: title ?? 'Detalhes',
    sheetPaddingBottom: Math.max(insets.bottom, 32),
    sheetTranslateY,
    backdropOpacity,
    dragPanHandlers,
    modalAnimationType,
  }
}
