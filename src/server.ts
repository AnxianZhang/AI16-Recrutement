import App from './app';

const PORT: number = 3000;

App.listen(PORT, (): void => {
    console.log(`Running on port ${PORT}`);
});