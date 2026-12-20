import EditableText from "./EditableText";  
import { resolveIcon } from "../data/icons"
import { DEFAULT_BANNER } from "../lib/constants"
import { getLayout } from "../lib/bannerLayout";

export default function Banner({ banner, editing, onChange, onPickIcon }) {
    const iconSrc = resolveIcon(banner.icon)
    const bannerSrc = banner.image ?? DEFAULT_BANNER
    const L = getLayout(banner)

    const hideOnError = (e) => (e.currentTarget.style.display = 'none')

    return (
        <div 
        className="relative mx-auto aspect-[4/7] w-67 md:w-72 xl:absolute xl:right-12 xl:top-6 xl:mx-0 xl:w-80"
        style={{ containerType: 'inline-size'}}
        >
            <img src={bannerSrc} alt="" className="absolute inset-0 h-full w-full" />

            {/*icon*/}

            <div  
            className="absolute"
            style={{
            left: `${L.iconX}%`,
            top: `${L.iconY}%`,
            width: `${L.iconSize}%`,
            transform: 'translate(-50%, -50%)',
        }}
        >
            {editing ? (
            <button
                onClick={onPickIcon}
                className="block w-full rounded border border-dashed border-wood-ink/60"
                >
                    {iconSrc ? (
                        <img
                            src={iconSrc}
                            alt=""
                            referrerPolicy="no-referrer"
                            onError={hideOnError}
                            className="block h-auto w-full"
                        />
                    ) : (
                        <span className="flex aspect-square items-center justify-center text-xs text-wood-ink">
                            icon
                        </span>
                    
                    )}
                </button>
            ) : (
                iconSrc && (
                    <img
                    src={iconSrc}
                    alt=""
                    referrerPolicy="no-referrer"
                    onError={hideOnError}
                    className="block h-auto w-full"
                    />
                )
            )    
            }
        </div>
        {/*heading*/}

        <div
            className="absolute left-1/2 flex -translate-x-1/2 flex-col text-center text-wood-ink"
            style={{ top: `${L.textY}%`, width: `${L.textWidth}%`, gap: `${L.gap}cqw`}}
            >
                <div style={{ fontSize: `${L.headingSize}cqw`}}>
                    <EditableText
                    as="h3"
                    editing={editing}
                    value={banner.heading}
                    onChange={(v) => onChange({ heading: v})}
                    className=" text-center tracking-widest font-bold"
                    />
                </div>
                <div style={{ fontSize: `${L.textSize}cqw`}}>
                    <EditableText
                    as="p"
                    multiline
                    editing={editing}
                    value={banner.text}
                    onChange={(v) => onChange({ text: v })}
                    className="text-center whitespace-pre-line"
                    />
                </div>
                </div> 
        </div>
       
    )
}