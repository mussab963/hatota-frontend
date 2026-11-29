import { BrowserRouter } from 'react-router'
import AppRoutes from './routes/AppRoutes'
import ThemeProvider from './context/ThemeProvider'
import ScrollReveal from './components/ScrollReveal'

export default function App() {
    return (
        <ThemeProvider>
            <BrowserRouter>
                <ScrollReveal />
                <AppRoutes />
            </BrowserRouter>
        </ThemeProvider>
    )
}