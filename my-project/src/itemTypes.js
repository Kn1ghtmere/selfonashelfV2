import Book from './components/Book'
import Poem from './components/Poem'
import ImageView from './components/ImageView'
import LinkView from './components/LinkView'
import EmbedView from './components/EmbedView'

export const itemTypes = {
    image: { label: 'Image' , View: ImageView, empty: { src: ''}},
    book: { label: 'Book', View: Book , empty: {pages: []}},
    poem: { label: 'Poem', View: Poem, empty: {title: '', stanzas: [], sign: ''}},
    link: { label: 'Link (opens new tab)', View: LinkView, empty: { url: ''}, open: 'tab'},
    embed: {label: 'Embed (opens as popup, can be vid music site etc)', View: EmbedView, empty: { url: ''} },
}