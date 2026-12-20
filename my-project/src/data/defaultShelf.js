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
        { id: 'poem1', type: 'poem', icon: 'musicpage', title: "My thoughts weren't what you sought", content: haytham, behavior: { tooltip: 'dont ask me who he is', sound: 'assets/sounds/ahem.mp3'} },
        { id: 'drawing', type: 'image', icon: 'drawframe', title: 'Drawing', content: { src: 'assets/drawing.png' }, behavior: { tooltip: 'is it good?', sound: 'assets/sounds/tada.mp3'} },
        { id: 'camera', type: 'gallery', icon: 'assets/camera1.png', title: 'Camera roll', behavior:{ tooltip: 'random pics from my cam roll', sound: 'assets/sounds/camera.ogg'}, 
        content: { images: cam },},
        { id: 'pijoncage', type:'image', icon: 'assets/pijoncage.png', title: 'pijon cage', behavior: { tooltip: 'a wise bird used to live here', sound: 'assets/sounds/pigeon.mp3'}, content: {src: 'assets/openscrol.png', width: 55}},
        { id: 'cattos', type: 'gallery', icon: 'assets/paw.png', title: 'cattos', behavior: { tooltip: 'i absolutely love cattos', sound: 'assets/sounds/cat.ogg'}, 
        content: { images: cat}}
      ],
    },
    {
      id: 'shelf-2',
      items: [
        { id: 'leeza', type: 'embed', icon: 'assets/hourlgass.png', title: 'Promodoro timer', behavior: { tooltip: 'my fren made it, i like it', sound: 'assets/sounds/clock.mp3'}, content: { url: 'https://pomofocus-app1.vercel.app'},},
        { id: 'dino', type:'embed', icon: 'assets/dino.png', title:'portfolio', behavior: { tooltips: 'my other kinda portfolio', sound: 'assets/sounds/dino.mp3'}, content: {url: 'https://kn1ghtmere.me'}},
        { id: 'minecraft', type: 'boom', icon: 'assets/minecraft.png', title: 'Minecraft', behavior:{ tooltip: 'i love this game', sound: 'assets/sounds/creeper.mp3'}, content: {},},
        { id: 'fonts', type: 'embed', icon: 'assets/quill.png', title: 'fonts', behavior: { tooltips: 'hows ur handwriting', sound: 'assets/sounds/book.wav'}, content: {url: 'https://fonts-nu-three.vercel.app/fonts.html'}},
        { id: 'game', type: 'embed', icon: 'assets/ship.png', title: 'game', behavior: { tooltip: 'A game i made, click to play', sound: 'assets/sounds/dino.mp3'}, content: {url: 'https://itch.io/embed-upload/20588114?color=3f2832'},},
        { id: 'omnitrix', type: '', icon: 'assets/Ominitrix.png', title: 'omnitrix', behavior: {tooltip: 'ITS HERO TIMEE', altIcon: 'assets/omnitrixopen.png', altOn: 'hover', flash: true, open: 'none'}}
      ]
    },

    {
      id: 'shelf-3',
      items: [
        { id: 'insta', type: 'link',icon: 'assets/insta.png',title:'instagram', behavior:{tooltip: 'it gets addictive sometimes', open: 'tab'}, content: {url: 'https://www.instagram.com/kn1ghtmere/'}},
        { id: 'chess', type: 'link',icon: 'assets/pawn.png', title: 'chess', behavior: { tooltip: 'send me a chalenge', open: 'tab'}, content: {url: 'https://www.chess.com/member/kn1ghtmeere'}},
        { id: 'discord', type: 'link',icon: 'assets/discord.png', title: 'discord', behavior: {tooltip: 'i basically live here', open: 'tab'}, content: {url: 'https://discord.com/users/872001251502587914'}},
        { id: 'github', type: 'link',icon: 'assets/github.png', title: 'github', behavior:{tooltip: 'star my repos', open: 'tab'}, content: {url: 'https://github.com/Kn1ghtmere'}},
      ]
    }

  ],
}