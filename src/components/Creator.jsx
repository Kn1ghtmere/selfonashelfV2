import { useState } from 'react'
import ShelfView from './ShelfView'
import ItemEditor from './ItemEditor'
import { useShelf } from '../hooks/useShelf'
import {emptyShelf} from '../data/emptyShelf'
import {itemTypes} from '../itemTypes'
import {exportShelf} from '../lib/exportShelf'
import IconPicker from './IconPicker'
import BannerSettings from './BannerSettings'

const newItem = () => ({
    type: 'image',
    icon: 'book',
    title: 'New Item',
    behavior: { tooltip: ''},
    content: {...itemTypes.image.empty},
})

export default function Creator({ onExit }) {
    const { shelf, addItem, updateItem, removeItem, addShelf, updateShelf, removeShelf, moveItem, moveItemShelf} = useShelf(
        emptyShelf,
        'selfonashelf:mine',
        

    )

    const [selectedId, setSelectedId] = useState(null)
    const selectedShelf = shelf.shelves.find((s) => s.items.some((i) => i.id === selectedId))
    const selectedIndex = selectedShelf
        ? selectedShelf.items.findIndex((i) => i.id === selectedId)
        : -1
    const selectedShelfIndex = selectedShelf ? shelf.shelves.indexOf(selectedShelf) : -1
    const [pickingIcon, setPickingIcon] = useState(false)
    const [previewing, setPreviewing] = useState(false)
    const [adjustingBanner, setAdjustingBanner] = useState(false)

    const selected = shelf.shelves.flatMap((s) => s.items).find((i) => i.id === selectedId)
    if (previewing) {
        return (
            <>
            <div className="fixed bottom-4 left-4 z-40 flex gap-2">
                <button
                onClick={() => setPreviewing(false)}
                className="rounded bg-parchment px-3 py-1.5 text-wood-ink"
                >
                    ← Keep editing
                </button>
                <button
                    onClick={() => exportShelf(shelf)}
                    className="rounded bg-parchment px-3 py-1.5 text-wood-ink"
                    >
                    Export
                </button>
            </div>

                <ShelfView shelf={shelf} />
            </>
        )
    }
    return (
        <>
        <div className="fixed bottom-4 left-4 z-40 flex gap-2">
        <button onClick={onExit} className="rounded bg-parchment px-3 py-1.5 text-wood-ink">
         ← Back
         </button>

        <button
        onClick={() => setAdjustingBanner((v) => !v)}
        className="rounded bg-parchment px-3 py-1.5 text-wood-ink"
        > 
        Banner Layout
        </button>

        <button
        onClick={() => {
            setSelectedId(null)
            setPickingIcon(false)
            setPreviewing(true)
            setAdjustingBanner(false)
        }}
        className="rounded bg-parchment px-3 py-1.5 text-wood-ink"
        >
            Preview
        </button>

        
         </div>

         <ShelfView
         shelf={shelf}
         editor={{
            onSelect: (item) => setSelectedId(item.id),
            onAdd: (shelfId) => {
                const id = crypto.randomUUID()
                addItem(shelfId, {...newItem(), id})
                setSelectedId(id)
            },
            onAddShelf: addShelf,
            onDeleteShelf: (s) => {
                if (s.items.length && !window.confirm(`Delete this shelf and its ${s.items.length} items(s)?`)) return
                setSelectedId(null)
                removeShelf(s.id)
            },
            onShelfChange: updateShelf,
            onPickBannerIcon: () => setPickingIcon(true),
         }}
         />

         {selected && (
            <ItemEditor 
            item={selected}
            onChange={(changes) => updateItem(selected.id, changes)}
            onDelete={() => {
                removeItem(selected.id)
                setSelectedId(null)
            }}
            onClose={() => setSelectedId(null)}
            onMove={(dir) => moveItem(selected.id, dir)}
            canMoveLeft={selectedIndex > 0}
            canMoveRight={selectedShelf ? selectedIndex < selectedShelf.items.length -1 : false}
            onMoveShelf={(dir) => moveItemShelf(selected.id, dir)}
            canMoveUp={selectedShelfIndex > 0}
            canMoveDown={selectedShelfIndex >= 0 && selectedShelfIndex < shelf.shelves.length -1}
            />
         )}

         {pickingIcon && (
            <IconPicker
            value={shelf.banner?.icon ?? ''}
            onPick={(key) => updateShelf({ banner: { ...shelf.banner , icon:key}})}
            onClose={() => setPickingIcon(false)}
            />
         )}

         {adjustingBanner && (
            <BannerSettings
            banner={shelf.banner}
            onChange={(layout) => updateShelf({ banner: { ...shelf.banner, layout}})}
            onClose={() => setAdjustingBanner(false)}
            />
         )}

        </>
    )
}