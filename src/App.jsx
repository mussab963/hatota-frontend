import { BrowserRouter } from 'react-router'
import AppRoutes from './routes/AppRoutes'
import ThemeProvider from './context/ThemeProvider'
import ErrorBoundary from './components/ErrorBoundary'

export default function App() {
    return (
        <ErrorBoundary>
            <ThemeProvider>
                <BrowserRouter>
                    <AppRoutes />
                </BrowserRouter>
            </ThemeProvider>
        </ErrorBoundary>
    )
}