import { useLayoutEffect, useRef } from "react";

function AutoTextArea({ value, onChange, className }) {
    const ref = useRef(null)

    useLayoutEffect(() => {
        const el = ref.current
        if (!el) return
        el.style.height = 'auto'
        el.style.height = `${el.scrollHeight}px`
    })

    return (
        <textarea
        ref={ref}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={1}
        className={`${className} resize-none overflow-hidden`}
        />
    )
}

export default function EditableText({
    value,
    onChange,
    editing,
    as: Tag = 'span',
    multiline = false,
    className= '',
}) {
    if (!editing) return <Tag className={className}>{value}</Tag>

    const shared = `${className} w-full border-b border-dashed border-current bg-transparent outline-none`

    if (multiline) {
        return <AutoTextArea value={value} onChange={onChange} className={shared} />
    }
    return <input value={value} onChange={(e) => onChange(e.target.value)} className={shared} />

}