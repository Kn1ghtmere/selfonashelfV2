import Modal from './Modal'
import { icons } from '../data/icons'
import { itemTypes } from '../itemTypes'
import PoemEditor from './PoemEditor'
import { isSafeImage } from '../lib/validate'
import BookEditor from './BookEditor'
import CustomIconField from './CustomIconField'
import UrlEditor from './UrlEditor'
import SoundField from './SoundField'
import { useState } from 'react'
import EmbedResizer from './EmbedResizer'
import { toEmbedUrl } from '../lib/embedUrl'
import IconSelect from './IconSelect'
import GalleryEditor from './GalleryEditor'



const field = 'mt-1 w-full rounded border border-shelf-edge bg-white/60 px-2 py-1'


export default function ItemEditor({ item, onChange, onDelete, onClose, onMove, canMoveLeft, canMoveRight, onMoveShelf, canMoveUp, canMoveDown }) {
  const src = item.content?.src ?? ''
  const okSrc = isSafeImage(src)
  const [resizing, setResizing] = useState(false)
  return (
    <>
    <Modal onClose={resizing ? () => {} : onClose}>
      <div className="max-h-[85vh] w-[90vw] max-w-md space-y-4 overflow-y-auto rounded bg-parchment p-6 text-wood-ink shadow-2xl">
        <label className="block">
          <span className="text-sm">Title</span>
          <input
            value={item.title}
            onChange={(e) => onChange({ title: e.target.value })}
            className={field}
          />
        </label>

        <label className="block">
          <span className="text-sm">Hover description</span>
          <input
            value={item.behavior?.tooltip ?? ''}
            onChange={(e) =>
              onChange({ behavior: { ...item.behavior, tooltip: e.target.value } })
            }
            className={field}
          />
        </label>


        

        <SoundField
          value={item.behavior?.sound ?? ''}
          onChange={(sound) => onChange({ behavior: { ...item.behavior, sound }})}
        />

        <div>
          <span className="text-sm">Icon</span>
          <div className="mt-1 flex flex-wrap gap-2">
            {Object.entries(icons).map(([key, path]) => (
              <button
                key={key}
                onClick={() => onChange({ icon: key })}
                className={`rounded p-1 ${item.icon === key ? 'bg-shelf' : 'bg-white/40'}`}
              >
                <img src={path} alt={key} className="h-10 w-auto" />
              </button>
            ))}
          </div>
          <CustomIconField value={item.icon} onPick={(icon) => onChange({ icon })} />
        </div>
        
        <div>
          <span className="text-sm">Second icon (optional tho)</span>
          <IconSelect
            value={item.behavior?.altIcon}
            allowNone
            onPick={(altIcon) => onChange({ behavior: { ...item.behavior, altIcon }})}
        />

            {item.behavior?.altIcon && (
              <label className="mt-2 block">
                <span className="text-sm">Swap to it on</span>
                <select
                  value={item.behavior?.altOn ?? 'hover'}
                  onChange={(e) =>
                    onChange({ behavior: { ...item.behavior, altOn: e.target.value }})
                  }
                  className={field}
                >
                  <option value="hover">Hover</option>
                  <option value="click">Click (toggles)</option>
                  <option value="open">While popup is open</option>
                </select>
              </label>
            )}
                      

        </div>

        
        <label className="block">
          <span className="text-sm">Opens as</span>
          <select
            value={item.type}
            onChange={(e) =>
              onChange({
                type: e.target.value,
                content: { ...itemTypes[e.target.value].empty },
              })
            }
            className={field}
          >
            {Object.entries(itemTypes).map(([key, t]) => (
              <option key={key} value={key}>
                {t.label}
              </option>
            ))}
          </select>
        </label>

        {item.type === 'image' && (
          <label className="block">
            <span className="text-sm">Image address</span>
            <input 
            value={src}
            onChange={(e) => onChange({ content: {src: e.target.value } })}
            placeholder="https://..."
            className={field}
            />
            {!okSrc && <span className="text-xs text-red-800">Must start with https://</span>}
          </label>
        )}

        {item.type === 'poem' && (
          <PoemEditor content={item.content} onChange={(content) => onChange({content})} />
        )}

        {item.type === 'book' && (
          <BookEditor content={item.content} onChange={(content) => onChange({ content })} />
        )}

        {item.type === 'gallery' && (
          <GalleryEditor content={item.content} onChange={(content) => onChange({ content })} />
        )}

        {(item.type === 'link' || item.type === 'embed') && (
          <UrlEditor
          type={item.type}
          content={item.content}
          onChange={(content) => onChange({content})}
          />
        )}

        {item.type === 'embed' && toEmbedUrl(item.content?.url) && (
          <button
            onClick={() => setResizing(true)}
            className="rounded border border-shelf-edge px-3 py-1.5 text-sm"
          >
            Resize embed..
          </button>
        )}

        <div className="flex items-center gap-2 text-sm">
          <span>Move</span>
          <button
            onClick={() => onMove(-1)}
            disabled={!canMoveLeft}
            title="earlier on this shelff"
            className="rounded border border-shelf-edge px-3 py-1 disabled:opacity-30"
        >
          ←
        </button>
        <button
          onClick={() => onMove(1)}
          disabled={!canMoveRight}
          title="Later on this shelf"
          className="rounded border border-shelf-edge px-3 py-1 disabled:opacity-30"
        >
          →
            
        </button>
        <button 
          onClick={() => onMoveShelf(-1)}
          disabled={!canMoveUp}
          title="To the shelf above"
          className="rounded border border-shelf-edge px-3 py-1 disabled:opacity-30"
          > 
          ↑
        </button>
        <button
          onClick={() => onMoveShelf(1)}
          disabled={!canMoveDown}
          title="To the shelf below"
          className="rounded border border-shelf-edge px-3 py-1 disabled:opacity-30"
          >
            ↓
          </button>
        </div>





        <div className="flex justify-between">
          <button onClick={onDelete} className="rounded px-3 py-1.5 text-red-900 underline">
            Delete
          </button>
          <button onClick={onClose} className="rounded bg-shelf px-4 py-1.5 text-parchment">
            Done
          </button>
        </div>
      </div>
    </Modal>

    {resizing && (
      <EmbedResizer
        content={item.content}
        title={item.title}
        onSave={(width, height) =>
          onChange({ content: { ...item.content, width, height } })
        }
        onClose={() => setResizing(false)}
        />
    )}

    
    </>
  )
}