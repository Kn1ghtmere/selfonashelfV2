import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ShelfView from './components/ShelfView'
import {emptyShelf} from './data/emptyShelf'

function load() {
    try {
        return JSON.parse(document.getElementById('shelf-data').textContent)
    } catch {
        return emptyShelf
    }
}

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <ShelfView shelf={load()} />
    </StrictMode>
)