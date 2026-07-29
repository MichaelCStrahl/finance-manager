declare module '*.sql' {
  const content: string
  export default content
}

declare module '*/migrations/migrations' {
  const migrations: {
    migrations: Record<string, string>
  }
  export default migrations
}

declare module '*/migrations/migrations.js' {
  const migrations: {
    migrations: Record<string, string>
  }
  export default migrations
}
