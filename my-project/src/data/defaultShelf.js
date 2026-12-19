import { knightsJourney } from './knightsJourney'
import { haytham } from './haytham'


const cam = ['1.jpeg','2.jpeg','3.jpeg','4.jpeg','5.jpeg','6.jpeg','7.jpeg','8.jpeg','9.jpeg','10.jpeg','11.jpeg','12.jpeg','13.jpeg','14.jpeg','15.jpeg','16.jpeg','17.jpeg','18.jpeg','19.jpeg','20.jpeg','21.jpeg'].map((f) => ({
  src: `assets/cam/${f}`,
}))

const cat = ['1.jpeg','2.jpeg','3.jpeg','4.jpeg','5.jpeg','6.jpeg'].map((f) => ({
  src: `assets/catto/${f}`,
}))

export const defaultShelf = {
  title: "Knightmere's Archive",
  banner: { image:'assets/bannerfat1.png', heading: '', text: ''},
  owner: 'kn1ghtmere',
  shelves: [
    {
      id: 'shelf-1',
      items: [
        { id: 'book1', type: 'book', icon: 'book', title: 'The Knights Journey', behavior:{ tooltip: 'a product of my boredom dont read', sound: 'assets/sounds/book.wav'}, content: { pages: knightsJourney } },
        { id: 'scroll1', type: 'image', icon: 'scroll', title: 'Scroll', content: { src: 'assets/scrollcontainer.png' }, behavior:{ tooltip: 'it rhymes tho', sound: 'assets/sounds/scroll.wav'} },
        { id: 'poem1', type: 'poem', icon: 'musicpage', title: "My thoughts weren't what you sought", content: haytham, behavior: { tooltip: 'dont ask me who he is', sound: 'ahem.mp3'} },
        { id: 'drawing', type: 'image', icon: 'drawframe', title: 'Drawing', content: { src: 'assets/drawing.png' }, behavior: { tooltip: 'is it good?', sound: 'tada.mp3'} },
        { id: 'camera', type: 'gallery', icon: 'assets/camera1.png', title: 'Camera roll', behavior:{ tooltip: 'random pics from my cam roll', sound: 'assets/sounds/camera.ogg'}, 
        content: { images: cam },},
        { id: 'pijoncage', type:'image', icon: 'assets/pijoncage.png', title: 'pijon cage', behavior: { tooltip: 'a wise bird used to live here', sound: 'assets/sounds/pigeon.mp3'}, content: {src: 'assets/openscrol.png', width: 55}},
        { id: 'cattos', type: 'gallery', icon: 'assets/paw.png', title: 'cattos', behavior: { tooltip: 'i absolutely love cattos', sound: 'assets/sounds/cat.ogg'}, 
        content: { images: cat}}
      ],
    },
    { id: 'shelf-2', items: [{ id: 'book2', type: 'book', icon: 'book', title: 'Coming soon', content: { pages: [] } }] },
    { id: 'shelf-3', items: [{ id: 'book3', type: 'book', icon: 'book', title: 'Coming soon', content: { pages: [] } }] },
  ],
}