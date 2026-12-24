import Navbar from '../components/Navbar'
import { Footer } from '../components/Sections'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Image credits',
  description: 'Photographers whose work appears on plussquire.com, with links and licenses.',
  alternates: { canonical: '/image-credits' },
}

const photos = [
  {"title": "Crazy macbook air screen", "author": "Aaron Parecki", "url": "https://www.flickr.com/photos/aaronpk/5471135165"},
  {"title": "My Work Station", "author": "Aaron Stidwell", "url": "https://www.flickr.com/photos/rankingfuuta/4439862854"},
  {"title": "closet", "author": "Amelia Sommer", "url": "https://www.flickr.com/photos/zestycarl/5382135010"},
  {"title": "Shirts in Window Display", "author": "aolin", "url": "https://www.flickr.com/photos/shoppeolina/19904004515"},
  {"title": "zeemanstruitje 006", "author": "Ballee", "url": "https://www.flickr.com/photos/knittingajour/5080641681"},
  {"title": "Cappuccino", "author": "Bryan Pocius", "url": "https://www.flickr.com/photos/pocius/4437445488"},
  {"title": "Bean selects from 2 Terabytes of video clips", "author": "BurnAway", "url": "https://www.flickr.com/photos/burnaway/6657496677/"},
  {"title": "Choclate", "author": "Charlotta Wasteson", "url": "https://www.flickr.com/photos/wastes/6354927567/"},
  {"title": "Introducing Asobi", "author": "Conway L.", "url": "https://www.flickr.com/photos/conwayl/7332172602"},
  {"title": "Square Place Setting", "author": "Dan Schmitt", "url": "https://www.flickr.com/photos/schmittdan/3209391217"},
  {"title": "Literary Criticism", "author": "David Mellis", "url": "https://www.flickr.com/photos/mellis/2374284614"},
  {"title": "DOUBLE-DIPPED", "author": "Dean Pie*******", "url": "https://www.flickr.com/photos/deanpieranunzi/13139153485"},
  {"title": "Gus - 16", "author": "Derek Key", "url": "https://www.flickr.com/photos/derekskey/7184026276"},
  {"title": "IMGP3877", "author": "different2une", "url": "https://www.flickr.com/photos/different2une/5296842853"},
  {"title": "iMac 27\" 2012", "author": "FuFu Wolf", "url": "https://www.flickr.com/photos/fufuwolf/8345201655"},
  {"title": "dillad babi/retro car coat", "author": "Gwenddolen", "url": "https://www.flickr.com/photos/37052710@N08/4222652225"},
  {"title": "IMG_9393", "author": "Hank Hession", "url": "https://www.flickr.com/photos/hankhession/21739413081"},
  {"title": "My new wallet came in today from @fab. #leather #handmade #madeinusa", "author": "hegyessy", "url": "https://www.flickr.com/photos/hegyessy/7606454034"},
  {"title": "Something from the head", "author": "Henry Söderlund", "url": "https://www.flickr.com/photos/hrns/15843514688"},
  {"title": "Leather bag", "author": "inger maaike", "url": "https://www.flickr.com/photos/ingermaaike2/7441252280"},
  {"title": "Warm new year's Eve", "author": "Iryna Yeroshko", "url": "https://www.flickr.com/photos/mandarina94/8326242919"},
  {"title": "Smiley", "author": "jabneyhastings", "url": "https://www.flickr.com/photos/jabneyhastings/4916095743"},
  {"title": "Three White Bowls", "author": "jar [o]", "url": "https://www.flickr.com/photos/jariceiii/5597917165"},
  {"title": "Bales+Louis83", "author": "Jean-Pierre Louis", "url": "https://www.flickr.com/photos/jplouis/5024354220/"},
  {"title": "box of worms", "author": "jeffschuler", "url": "https://www.flickr.com/photos/jeffschuler/2490947679"},
  {"title": "Finished Tangled Yoke Cardigan", "author": "jenn", "url": "https://www.flickr.com/photos/happyskrappy/4414384847"},
  {"title": "Mill City Farmer's Market", "author": "Joel Riedesel", "url": "https://www.flickr.com/photos/joelriedesel/9055114292"},
  {"title": "The back of the briefcase", "author": "JooJoobs.Etsy.com", "url": "https://www.flickr.com/photos/96753330@N02/8915685423"},
  {"title": "Shades of warmth", "author": "Joris de Vrede", "url": "https://www.flickr.com/photos/jorisdevrede/2580115450"},
  {"title": "chocolate-2", "author": "jules", "url": "https://www.flickr.com/photos/stone-soup/3866423477"},
  {"title": "Chocolate Peanut Butter Granola", "author": "Kari Sullivan", "url": "https://www.flickr.com/photos/ilovemypit/4395703280"},
  {"title": "Tea for one", "author": "KARL-SEBASTIAN SCHULTE", "url": "https://www.flickr.com/photos/karlsebastianschulte/15833536048"},
  {"title": "Flat white coffee at Axil Coffee in Hawthorn", "author": "Katherine Lim", "url": "https://www.flickr.com/photos/ultrakml/17350959312"},
  {"title": "Ironing board", "author": "Kazuhiro Keino", "url": "https://www.flickr.com/photos/djkeino/6971268656"},
  {"title": "making pretty", "author": ">littleyiye<", "url": "https://www.flickr.com/photos/little_yiye/7347211218"},
  {"title": "clutch", "author": "Marita", "url": "https://www.flickr.com/photos/marikoiv/6672663709"},
  {"title": "cup of coffee", "author": "Markus Spiske", "url": "https://www.flickr.com/photos/markusspiske/14210778800"},
  {"title": "The Denby...", "author": "Matt Seppings", "url": "https://www.flickr.com/photos/chumpolo/3753457332"},
  {"title": "Another setup shot", "author": "Matthew Pearce", "url": "https://www.flickr.com/photos/48126477@N05/14794148557"},
  {"title": "7 Days a Week VII | Handmade Deerskin Shoulder Bag | Made to Order | Sustainable", "author": "media.digest", "url": "https://www.flickr.com/photos/photo-digest/20793633003"},
  {"title": "Estee Lauder Brushes", "author": "Melinda Seckington", "url": "https://www.flickr.com/photos/mseckington/4150460334"},
  {"title": "Maidenhair Fern Mug (large)", "author": "Melissa Bridgman", "url": "https://www.flickr.com/photos/bridgmanpottery/156523303"},
  {"title": "Fire Water", "author": "Michael Gaffney", "url": "https://www.flickr.com/photos/mgaffney/62318211"},
  {"title": "DSC02037", "author": "Mike P.", "url": "https://www.flickr.com/photos/ncmichael2k3/5289982079"},
  {"title": "jan30_13", "author": "Morag Riddell", "url": "https://www.flickr.com/photos/morag_riddell/8445664613"},
  {"title": "Untitled", "author": "Paul Miller", "url": "https://www.flickr.com/photos/paulmiller/13465462524"},
  {"title": "20141104-DSC_0819okgood copy", "author": "Pingz Man", "url": "https://www.flickr.com/photos/pingzman/15130857423"},
  {"title": "Cold brew", "author": "Rahim Packir Saibo", "url": "https://www.flickr.com/photos/therahim/14264497057"},
  {"title": "Unboxing Fairphone", "author": "Rainer Stropek", "url": "https://www.flickr.com/photos/rainerstropek/11710150025"},
  {"title": "En el lanzamientos del #iPhone6 en México @macstoremexico... En unos m", "author": "Raul Ramirez", "url": "https://www.flickr.com/photos/vuarnet/15485460089"},
  {"title": "chloe_2", "author": "ryan melaugh", "url": "https://www.flickr.com/photos/120632374@N07/13939877923"},
  {"title": "UltimoCoffee", "author": "Shinya Suzuki", "url": "https://www.flickr.com/photos/shinyasuzuki/6183893868"},
  {"title": "IMG_1055", "author": "Sofie Coorevits", "url": "https://www.flickr.com/photos/127653900@N08/15990981885"},
  {"title": "Godfather", "author": "Stuart Webster", "url": "https://www.flickr.com/photos/stuartwebster/4599786176"},
  {"title": "P7215364", "author": "whity", "url": "https://www.flickr.com/photos/whitefield_d/5960693025"},
  {"title": "iPad & iPhone", "author": "Yutaka Tsutano", "url": "https://www.flickr.com/photos/ivyfield/4486938457"},
]

export default function ImageCreditsPage() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '68px' }}>
        <style>{`
          .ic { padding: 56px 0 88px; }
          .ic p { max-width: 68ch; color: var(--ink3); margin-top: 14px; }
          .ic p a, .ic li a { color: var(--g); }
          .ic ul { list-style: none; columns: 2; column-gap: 48px; margin-top: 32px; }
          .ic li { break-inside: avoid; padding: 10px 0; border-top: 1px solid var(--border); font-size: 15.5px; overflow-wrap: anywhere; }
          @media (max-width: 760px) { .ic ul { columns: 1; } }
        `}</style>
        <section className="ic">
          <div className="wrap">
            <h1>Image credits</h1>
            <p>
              Screens on this site show demo stores and sample data we made ourselves: Aldine, Fern &amp; Clay, Northwool, Cask &amp; Amber, Rosalie Botanics, Hollis &amp; Oat, Halden Audio, Tibbet &amp; Hound, Pennick &amp; Rowe and Tallyfield are not real companies.
            </p>
            <p>
              The photos are by the people below, used under the <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener noreferrer">CC BY 2.0 license</a>. We cropped them, and placed some inside sample screens. The photographers have no connection with PlusSquire.
            </p>
            <ul>
              {photos.map((p) => (
                <li key={p.url}><a href={p.url} target="_blank" rel="noopener noreferrer">{p.title}</a> by {p.author}</li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
