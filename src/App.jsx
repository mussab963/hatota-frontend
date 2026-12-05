import { BrowserRouter } from 'react-router'
import AppRoutes from './routes/AppRoutes'
import ThemeProvider from './context/ThemeProvider'
import AuthProvider from './context/AuthProvider'
import ErrorBoundary from './components/ErrorBoundary'

export default function App() {
    return (
        <ErrorBoundary>
            <ThemeProvider>
                <AuthProvider>
                    <BrowserRouter>
                        <AppRoutes />
                    </BrowserRouter>
                </AuthProvider>
            </ThemeProvider>
        </ErrorBoundary>
    )
}
