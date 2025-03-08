import Express from 'express'

const app = Express()
const PORT: number = 3000

app.listen(PORT, () => {
    console.log(`Running on port ${PORT}`)
})