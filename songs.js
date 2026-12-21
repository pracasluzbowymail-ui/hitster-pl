/* Baza utworów: "Wykonawca|Tytuł|Rok pierwszego wydania|tagi"
   Tagi: l = polski, p = pop, r = rock, h = hip-hop/rap, f = muzyka filmowa, d = disco polo
   Rok to rok pierwszego wydania nagrania (singla lub albumu, który ukazał się wcześniej),
   a nie reedycji/remasteru. Podczas gry rok jest dodatkowo porównywany z najwcześniejszą
   datą tego nagrania w iTunes (patrz app.js: verifyYear). */
window.SONGS_RAW = `
The Beatles|Help!|1965|pr
The Beatles|Yesterday|1965|pr
The Beatles|Hey Jude|1968|pr
The Beatles|Here Comes the Sun|1969|pr
The Beatles|Let It Be|1970|pr
The Rolling Stones|(I Can't Get No) Satisfaction|1965|r
The Rolling Stones|Paint It Black|1966|r
The Beach Boys|Good Vibrations|1966|p
The Kinks|You Really Got Me|1964|r
The Animals|The House of the Rising Sun|1964|r
Bob Dylan|Like a Rolling Stone|1965|r
Simon & Garfunkel|Mrs. Robinson|1968|pf
Simon & Garfunkel|Bridge over Troubled Water|1970|p
The Doors|Light My Fire|1967|r
The Jimi Hendrix Experience|Purple Haze|1967|r
Aretha Franklin|Respect|1967|p
Marvin Gaye|I Heard It Through the Grapevine|1968|p
Nancy Sinatra|These Boots Are Made for Walkin'|1965|p
The Monkees|I'm a Believer|1966|p
Procol Harum|A Whiter Shade of Pale|1967|r
Louis Armstrong|What a Wonderful World|1967|p
Frank Sinatra|My Way|1969|p
Creedence Clearwater Revival|Proud Mary|1969|r
Creedence Clearwater Revival|Fortunate Son|1969|r
The Mamas & The Papas|California Dreamin'|1965|p
Ben E. King|Stand by Me|1961|p
Elvis Presley|Can't Help Falling in Love|1961|pf
Elvis Presley|Suspicious Minds|1969|pr
Chubby Checker|The Twist|1960|p
Roy Orbison|Oh, Pretty Woman|1964|pr
The Supremes|Baby Love|1964|p
Tom Jones|It's Not Unusual|1965|p
Otis Redding|(Sittin' On) The Dock of the Bay|1968|p
Shocking Blue|Venus|1969|r
The Zombies|She's Not There|1964|r
Shirley Bassey|Goldfinger|1964|pf
Led Zeppelin|Whole Lotta Love|1969|r
David Bowie|Space Oddity|1969|r
Queen|Bohemian Rhapsody|1975|r
Queen|We Will Rock You|1977|r
Queen|Don't Stop Me Now|1978|r
Queen|Another One Bites the Dust|1980|r
Queen & David Bowie|Under Pressure|1981|r
Queen|I Want to Break Free|1984|r
Queen|The Show Must Go On|1991|r
ABBA|Waterloo|1974|p
ABBA|Mamma Mia|1975|p
ABBA|Dancing Queen|1976|p
ABBA|Gimme! Gimme! Gimme! (A Man After Midnight)|1979|p
ABBA|The Winner Takes It All|1980|p
Led Zeppelin|Stairway to Heaven|1971|r
Deep Purple|Smoke on the Water|1972|r
Pink Floyd|Money|1973|r
Pink Floyd|Wish You Were Here|1975|r
Pink Floyd|Another Brick in the Wall, Pt. 2|1979|r
Eagles|Hotel California|1976|r
Fleetwood Mac|Dreams|1977|pr
Fleetwood Mac|Go Your Own Way|1977|r
Bee Gees|Stayin' Alive|1977|pf
Bee Gees|Night Fever|1977|pf
Gloria Gaynor|I Will Survive|1978|p
Donna Summer|I Feel Love|1977|p
Boney M.|Daddy Cool|1976|p
Boney M.|Rivers of Babylon|1978|p
Boney M.|Rasputin|1978|p
Village People|Y.M.C.A.|1978|p
Elton John|Your Song|1970|p
Elton John|Rocket Man (I Think It's Going to Be a Long, Long Time)|1972|pr
Elton John|Crocodile Rock|1972|pr
David Bowie|Starman|1972|r
David Bowie|"Heroes"|1977|r
John Lennon|Imagine|1971|p
Bob Marley & The Wailers|Is This Love|1978|p
Bob Marley & The Wailers|Could You Be Loved|1980|p
Lynyrd Skynyrd|Sweet Home Alabama|1974|r
AC/DC|Highway to Hell|1979|r
AC/DC|Back in Black|1980|r
AC/DC|Thunderstruck|1990|r
The Clash|London Calling|1979|r
Sex Pistols|God Save the Queen|1977|r
Kiss|I Was Made for Lovin' You|1979|r
Earth, Wind & Fire|September|1978|p
Stevie Wonder|Superstition|1972|p
Carl Douglas|Kung Fu Fighting|1974|p
The Jackson 5|ABC|1970|p
Don McLean|American Pie|1971|p
Rod Stewart|Da Ya Think I'm Sexy?|1978|p
Supertramp|The Logical Song|1979|r
Dire Straits|Sultans of Swing|1978|r
Electric Light Orchestra|Mr. Blue Sky|1977|r
Chic|Le Freak|1978|p
Patti Smith Group|Because the Night|1978|r
The Police|Roxanne|1978|r
The Police|Every Breath You Take|1983|pr
Paul McCartney & Wings|Live and Let Die|1973|rf
Bob Dylan|Knockin' on Heaven's Door|1973|rf
Olivia Newton-John & John Travolta|You're the One That I Want|1978|pf
The Sugarhill Gang|Rapper's Delight|1979|h
Michael Jackson|Don't Stop 'Til You Get Enough|1979|p
Blondie|Call Me|1980|pf
Toto|Africa|1982|pr
Bonnie Tyler|Total Eclipse of the Heart|1983|p
Bonnie Tyler|Holding Out for a Hero|1984|pf
Michael Jackson|Bad|1987|p
Michael Jackson|Black or White|1991|p
Madonna|Like a Virgin|1984|p
Madonna|Like a Prayer|1989|p
Madonna|Vogue|1990|p
Prince & The Revolution|Purple Rain|1984|rf
Whitney Houston|I Wanna Dance with Somebody (Who Loves Me)|1987|p
Whitney Houston|I Will Always Love You|1992|pf
Cyndi Lauper|Girls Just Want to Have Fun|1983|p
a-ha|The Sun Always Shines on T.V.|1985|p
Europe|The Final Countdown|1986|r
Bon Jovi|Livin' on a Prayer|1986|r
Bon Jovi|It's My Life|2000|r
Guns N' Roses|Sweet Child O' Mine|1987|r
Guns N' Roses|November Rain|1991|r
Survivor|Eye of the Tiger|1982|rf
Kenny Loggins|Footloose|1984|pf
Kenny Loggins|Danger Zone|1986|rf
Irene Cara|Flashdance...What a Feeling|1983|pf
Berlin|Take My Breath Away|1986|pf
Ray Parker Jr.|Ghostbusters|1984|pf
Huey Lewis & The News|The Power of Love|1985|pf
Duran Duran|A View to a Kill|1985|pf
Duran Duran|Hungry Like the Wolf|1982|p
Bill Medley & Jennifer Warnes|(I've Had) The Time of My Life|1987|pf
Joe Cocker & Jennifer Warnes|Up Where We Belong|1982|pf
Stevie Wonder|I Just Called to Say I Love You|1984|pf
Lionel Richie|Say You, Say Me|1985|pf
Simple Minds|Don't You (Forget About Me)|1985|rf
Vangelis|Chariots of Fire|1981|f
Wham!|Last Christmas|1984|p
Wham!|Wake Me Up Before You Go-Go|1984|p
George Michael|Careless Whisper|1984|p
Modern Talking|You're My Heart, You're My Soul|1984|p
Modern Talking|Cheri, Cheri Lady|1985|p
Modern Talking|Brother Louie|1986|p
Sandra|(I'll Never Be) Maria Magdalena|1985|p
C.C. Catch|I Can Lose My Heart Tonight|1985|p
Depeche Mode|Just Can't Get Enough|1981|p
Depeche Mode|Personal Jesus|1989|pr
Depeche Mode|Enjoy the Silence|1990|pr
Eurythmics|Sweet Dreams (Are Made of This)|1983|p
Tears for Fears|Everybody Wants to Rule the World|1985|p
Dead or Alive|You Spin Me Round (Like a Record)|1984|p
Rick Astley|Never Gonna Give You Up|1987|p
Kylie Minogue|I Should Be So Lucky|1987|p
Phil Collins|In the Air Tonight|1981|pr
Bruce Springsteen|Born in the U.S.A.|1984|r
Bruce Springsteen|Dancing in the Dark|1984|r
U2|With or Without You|1987|r
U2|One|1991|r
U2|Beautiful Day|2000|r
Billy Idol|White Wedding|1982|r
Joan Jett & The Blackhearts|I Love Rock 'n' Roll|1981|r
Pet Shop Boys|It's a Sin|1987|p
Falco|Rock Me Amadeus|1985|p
Scorpions|Still Loving You|1984|r
Scorpions|Wind of Change|1990|r
Bobby McFerrin|Don't Worry, Be Happy|1988|p
Tracy Chapman|Fast Car|1988|p
Roxette|The Look|1988|pr
Roxette|Listen to Your Heart|1988|p
Kim Wilde|Kids in America|1981|p
Men at Work|Down Under|1981|pr
Laura Branigan|Self Control|1984|p
Desireless|Voyage voyage|1986|p
Kate Bush|Running Up That Hill (A Deal with God)|1985|p
Spandau Ballet|True|1983|p
Culture Club|Karma Chameleon|1983|p
Tina Turner|What's Love Got to Do with It|1984|p
Tina Turner|The Best|1989|pr
Tina Turner|GoldenEye|1995|pf
Chris Isaak|Wicked Game|1989|p
Beastie Boys|(You Gotta) Fight for Your Right (To Party!)|1986|hr
Run-DMC|Walk This Way|1986|h
Grandmaster Flash & The Furious Five|The Message|1982|h
Public Enemy|Fight the Power|1989|hf
N.W.A.|Straight Outta Compton|1988|h
MC Hammer|U Can't Touch This|1990|h
Nirvana|Smells Like Teen Spirit|1991|r
R.E.M.|Losing My Religion|1991|r
Red Hot Chili Peppers|Under the Bridge|1991|r
Red Hot Chili Peppers|Scar Tissue|1999|r
Red Hot Chili Peppers|Californication|1999|r
Metallica|Enter Sandman|1991|r
Metallica|Nothing Else Matters|1991|r
Oasis|Wonderwall|1995|r
Blur|Song 2|1997|r
Radiohead|Creep|1992|r
Radiohead|Karma Police|1997|r
The Cranberries|Linger|1993|r
The Cranberries|Zombie|1994|r
Alanis Morissette|Ironic|1995|r
No Doubt|Don't Speak|1995|pr
Spice Girls|Wannabe|1996|p
Backstreet Boys|Everybody (Backstreet's Back)|1997|p
Backstreet Boys|I Want It That Way|1999|p
Britney Spears|...Baby One More Time|1998|p
Britney Spears|Toxic|2003|p
Christina Aguilera|Genie in a Bottle|1999|p
Céline Dion|My Heart Will Go On|1997|pf
Mariah Carey|Hero|1993|p
Mariah Carey|All I Want for Christmas Is You|1994|p
TLC|Waterfalls|1994|p
TLC|No Scrubs|1999|ph
Coolio|Gangsta's Paradise (feat. L.V.)|1995|hf
2Pac|California Love (feat. Dr. Dre & Roger Troutman)|1995|h
2Pac|Changes|1998|h
The Notorious B.I.G.|Juicy|1994|h
The Notorious B.I.G.|Hypnotize|1997|h
Dr. Dre|Still D.R.E. (feat. Snoop Dogg)|1999|h
Will Smith|Men in Black|1997|hf
Fugees|Killing Me Softly with His Song|1996|h
Wu-Tang Clan|C.R.E.A.M.|1993|h
House of Pain|Jump Around|1992|h
Snoop Doggy Dogg|Gin and Juice|1993|h
Haddaway|What Is Love|1993|p
Dr. Alban|It's My Life|1992|p
2 Unlimited|No Limit|1993|p
Ace of Base|All That She Wants|1992|p
Scatman John|Scatman (Ski-Ba-Bop-Ba-Dop-Bop)|1994|p
Lou Bega|Mambo No. 5 (A Little Bit of...)|1999|p
Eiffel 65|Blue (Da Ba Dee)|1998|p
Vengaboys|Boom, Boom, Boom, Boom!!|1998|p
Vengaboys|We're Going to Ibiza!|1999|p
Aqua|Barbie Girl|1997|p
Ricky Martin|Livin' la Vida Loca|1999|p
Shania Twain|Man! I Feel Like a Woman!|1997|p
Green Day|Basket Case|1994|r
Green Day|Boulevard of Broken Dreams|2004|r
The Offspring|Pretty Fly (For a White Guy)|1998|r
Bloodhound Gang|The Bad Touch|1999|r
Smash Mouth|All Star|1999|r
The Verve|Bitter Sweet Symphony|1997|r
Robbie Williams|Angels|1997|p
Robbie Williams|Rock DJ|2000|p
Robbie Williams|Feel|2002|p
Cher|Believe|1998|p
Madonna|Frozen|1998|p
Madonna|Hung Up|2005|p
The Prodigy|Firestarter|1996|r
Faithless|Insomnia|1995|p
Darude|Sandstorm|1999|p
Chumbawamba|Tubthumping|1997|r
Hanson|MMMBop|1997|p
Natalie Imbruglia|Torn|1997|p
Seal|Kiss from a Rose|1994|pf
Elton John|Can You Feel the Love Tonight|1994|pf
Aerosmith|I Don't Want to Miss a Thing|1998|rf
Bryan Adams|(Everything I Do) I Do It for You|1991|pf
Phil Collins|You'll Be In My Heart|1999|pf
Rednex|Cotton Eye Joe|1994|p
Foo Fighters|Everlong|1997|r
Foo Fighters|Learn to Fly|1999|r
Foo Fighters|The Pretender|2007|r
Rammstein|Du hast|1997|r
Rammstein|Sonne|2001|r
Shakira|Whenever, Wherever|2001|p
Shakira|Hips Don't Lie (feat. Wyclef Jean)|2006|p
Shakira|Waka Waka (This Time for Africa)|2010|p
Beyoncé|Crazy in Love (feat. JAY-Z)|2003|ph
Beyoncé|Single Ladies (Put a Ring on It)|2008|p
Beyoncé|Halo|2008|p
Rihanna|Umbrella (feat. JAY-Z)|2007|p
Rihanna|We Found Love (feat. Calvin Harris)|2011|p
Rihanna|Diamonds|2012|p
Lady Gaga|Poker Face|2008|p
Lady Gaga|Bad Romance|2009|p
Lady Gaga & Bradley Cooper|Shallow|2018|pf
The Black Eyed Peas|Where Is the Love?|2003|ph
The Black Eyed Peas|I Gotta Feeling|2009|p
OutKast|Hey Ya!|2003|hp
50 Cent|In da Club|2003|h
Nelly|Hot in Herre|2002|h
Kanye West|Gold Digger (feat. Jamie Foxx)|2005|h
Kanye West|Stronger|2007|h
JAY-Z & Alicia Keys|Empire State of Mind|2009|h
Gnarls Barkley|Crazy|2006|p
Amy Winehouse|Rehab|2006|p
Amy Winehouse|Back to Black|2006|p
Coldplay|Yellow|2000|r
Coldplay|The Scientist|2002|r
Coldplay|Clocks|2002|r
Coldplay|Viva la Vida|2008|pr
Coldplay|Paradise|2011|p
Linkin Park|In the End|2000|r
Linkin Park|Numb|2003|r
Evanescence|Bring Me to Life|2003|rf
The Killers|Mr. Brightside|2003|r
The White Stripes|Seven Nation Army|2003|r
Kings of Leon|Use Somebody|2008|r
Arctic Monkeys|I Bet You Look Good on the Dancefloor|2005|r
Arctic Monkeys|Do I Wanna Know?|2013|r
Franz Ferdinand|Take Me Out|2004|r
Gorillaz|Clint Eastwood|2001|ph
Gorillaz|Feel Good Inc.|2005|ph
Daft Punk|One More Time|2000|p
Daft Punk|Get Lucky (feat. Pharrell Williams & Nile Rodgers)|2013|p
Justin Timberlake|Cry Me a River|2002|p
Justin Timberlake|SexyBack|2006|p
Justin Timberlake|CAN'T STOP THE FEELING!|2016|pf
Nelly Furtado|Promiscuous (feat. Timbaland)|2006|p
Nelly Furtado|Maneater|2006|p
Avril Lavigne|Complicated|2002|pr
Avril Lavigne|Girlfriend|2007|pr
Kelly Clarkson|Since U Been Gone|2004|pr
P!nk|So What|2008|pr
Katy Perry|I Kissed a Girl|2008|p
Katy Perry|Firework|2010|p
Katy Perry|Roar|2013|p
Leona Lewis|Bleeding Love|2007|p
James Blunt|You're Beautiful|2004|p
Duffy|Mercy|2008|p
Las Ketchup|The Ketchup Song (Aserejé)|2002|p
O-Zone|Dragostea Din Tei|2003|p
Kylie Minogue|Can't Get You Out of My Head|2001|p
Usher|Yeah! (feat. Lil Jon & Ludacris)|2004|h
Flo Rida|Low (feat. T-Pain)|2007|h
Lil Wayne|Lollipop (feat. Static Major)|2008|h
Snoop Dogg|Drop It Like It's Hot (feat. Pharrell)|2004|h
Eminem|My Name Is|1999|h
Eminem|The Real Slim Shady|2000|h
Eminem|Without Me|2002|h
Eminem|Lose Yourself|2002|hf
Eminem|Love the Way You Lie (feat. Rihanna)|2010|h
Eminem|Rap God|2013|h
Bob Sinclar|Love Generation|2005|p
David Guetta|When Love Takes Over (feat. Kelly Rowland)|2009|p
David Guetta|Titanium (feat. Sia)|2011|p
Train|Hey, Soul Sister|2009|p
Jason Mraz|I'm Yours|2008|p
Snow Patrol|Chasing Cars|2006|r
Muse|Supermassive Black Hole|2006|r
Muse|Uprising|2009|r
System of a Down|Chop Suey!|2001|r
Queens of the Stone Age|No One Knows|2002|r
Nickelback|How You Remind Me|2001|r
Shaggy|It Wasn't Me (feat. Rikrok)|2000|p
Modjo|Lady (Hear Me Tonight)|2000|p
Adele|Rolling in the Deep|2010|p
Adele|Someone Like You|2011|p
Adele|Skyfall|2012|pf
Adele|Hello|2015|p
Bruno Mars|Just the Way You Are|2010|p
Bruno Mars|Locked Out of Heaven|2012|p
Mark Ronson|Uptown Funk (feat. Bruno Mars)|2014|p
Ed Sheeran|Thinking Out Loud|2014|p
Ed Sheeran|Shape of You|2017|p
Ed Sheeran|Perfect|2017|p
Pharrell Williams|Happy|2013|pf
Gotye|Somebody That I Used to Know (feat. Kimbra)|2011|p
LMFAO|Party Rock Anthem (feat. Lauren Bennett & GoonRock)|2011|p
PSY|Gangnam Style|2012|p
Carly Rae Jepsen|Call Me Maybe|2011|p
Avicii|Levels|2011|p
Avicii|Wake Me Up|2013|p
Imagine Dragons|Radioactive|2012|r
Imagine Dragons|Believer|2017|r
Lorde|Royals|2013|p
Taylor Swift|Love Story|2008|p
Taylor Swift|Shake It Off|2014|p
Taylor Swift|Blank Space|2014|p
Taylor Swift|Cruel Summer|2019|p
Taylor Swift|Anti-Hero|2022|p
Sia|Chandelier|2014|p
Sia|Cheap Thrills|2015|p
Major Lazer & DJ Snake|Lean On (feat. MØ)|2015|p
Luis Fonsi & Daddy Yankee|Despacito|2017|p
Justin Bieber|Baby (feat. Ludacris)|2010|p
Justin Bieber|Sorry|2015|p
The Weeknd|Can't Feel My Face|2015|p
The Weeknd|Starboy (feat. Daft Punk)|2016|p
The Weeknd|Blinding Lights|2019|p
Billie Eilish|bad guy|2019|p
Billie Eilish|No Time To Die|2020|pf
Billie Eilish|What Was I Made For?|2023|pf
Billie Eilish|BIRDS OF A FEATHER|2024|p
Lil Nas X|Old Town Road|2018|h
Lil Nas X|MONTERO (Call Me By Your Name)|2021|hp
Drake|Hotline Bling|2015|h
Drake|One Dance (feat. Wizkid & Kyla)|2016|hp
Drake|God's Plan|2018|h
Kendrick Lamar|HUMBLE.|2017|h
Kendrick Lamar|Not Like Us|2024|h
Macklemore & Ryan Lewis|Can't Hold Us (feat. Ray Dalton)|2011|h
Macklemore & Ryan Lewis|Thrift Shop (feat. Wanz)|2012|h
Post Malone & Swae Lee|Sunflower (Spider-Man: Into the Spider-Verse)|2018|hf
Post Malone|Circles|2019|p
Travis Scott|SICKO MODE|2018|h
Wiz Khalifa|See You Again (feat. Charlie Puth)|2015|hf
Nicki Minaj|Super Bass|2010|h
Nicki Minaj|Starships|2012|p
Cardi B|Bodak Yellow|2017|h
Childish Gambino|This Is America|2018|h
Jack Harlow|First Class|2022|h
Dua Lipa|New Rules|2017|p
Dua Lipa|Don't Start Now|2019|p
Dua Lipa|Levitating|2020|p
Dua Lipa|Dance the Night|2023|pf
Dua Lipa|Houdini|2023|p
Ryan Gosling|I'm Just Ken|2023|pf
Calvin Harris|Summer|2014|p
Calvin Harris|This Is What You Came For (feat. Rihanna)|2016|p
Hozier|Take Me to Church|2013|r
Hozier|Too Sweet|2024|r
Lana Del Rey|Video Games|2011|p
Lana Del Rey|Summertime Sadness|2012|p
Of Monsters and Men|Little Talks|2011|r
twenty one pilots|Stressed Out|2015|r
OneRepublic|Counting Stars|2013|p
Idina Menzel|Let It Go|2013|pf
Sam Smith|Writing's on the Wall|2015|pf
Måneskin|ZITTI E BUONI|2021|r
Måneskin|I WANNA BE YOUR SLAVE|2021|r
Shawn Mendes & Camila Cabello|Señorita|2019|p
Camila Cabello|Havana (feat. Young Thug)|2017|p
Lewis Capaldi|Someone You Loved|2018|p
Tones and I|Dance Monkey|2019|p
Harry Styles|Watermelon Sugar|2019|p
Harry Styles|As It Was|2022|p
Glass Animals|Heat Waves|2020|p
Olivia Rodrigo|drivers license|2021|p
Olivia Rodrigo|good 4 u|2021|pr
Olivia Rodrigo|vampire|2023|p
Doja Cat|Say So|2019|p
Miley Cyrus|Party in the U.S.A.|2009|p
Miley Cyrus|Wrecking Ball|2013|p
Miley Cyrus|Flowers|2023|p
SZA|Kill Bill|2022|p
Sabrina Carpenter|Espresso|2024|p
Chappell Roan|Good Luck, Babe!|2024|p
Benson Boone|Beautiful Things|2024|p
Teddy Swims|Lose Control|2023|p
Lady Gaga & Bruno Mars|Die With A Smile|2024|p
ROSÉ & Bruno Mars|APT.|2024|p
Czesław Niemen|Dziwny jest ten świat|1967|lr
Maryla Rodowicz|Małgośka|1973|lp
Anna Jantar|Tyle słońca w całym mieście|1974|lp
Budka Suflera|Cień wielkiej góry|1975|lr
Krzysztof Krawczyk|Parostatek|1976|lp
Budka Suflera|Jolka, Jolka pamiętasz|1982|lr
Lady Pank|Mniej niż zero|1983|lr
Maanam|Kocham cię, kochanie moje|1983|lr
Kombi|Słodkiego miłego życia|1984|lp
Lady Pank|Zawsze tam gdzie ty|1990|lr
Wilki|Baśka|2002|lr
Hey|Teksański|1993|lr
Edyta Górniak|To nie ja!|1994|lp
Varius Manx|Orła cień|1996|lp
Budka Suflera|Takie tango|1997|lr
Kayah & Goran Bregović|Prawy do lewego|1999|lp
Krzysztof Krawczyk & Goran Bregović|Mój przyjacielu|2001|lp
Myslovitz|Długość dźwięku samotności|1999|lr
Paktofonika|Jestem Bogiem|2000|lh
Brathanki|Czerwone korale|2000|lp
Myslovitz|Chciałbym umrzeć z miłości|2002|lr
Feel|Jak anioła głos|2007|lp
Sylwia Grzeszczak|Małe rzeczy|2011|lp
Enej|Skrzydlate ręce|2012|lp
Margaret|Thank You Very Much|2013|lp
Sarsa|Naucz mnie|2015|lp
Michał Szpak|Color of Your Life|2016|lp
Taco Hemingway|Następna stacja|2015|lh
Dawid Podsiadło|Małomiasteczkowy|2018|lp
Mata|Patointeligencja|2019|lh
Quebonafide|BUBBLETEA (feat. Daria Zawiałow)|2020|lh
Kwiat Jabłoni|Dziś późno pójdę spać|2018|lp
sanah|Szampan|2020|lp
Young Leosia|Szklanki|2021|lh
Blanka|Solo|2022|lp
Luna|The Tower|2024|lp
Justyna Steczkowska|GAJA|2024|lp
Boys|Jesteś szalona|1997|ld
Akcent|Przez twe oczy zielone|2014|ld
Weekend|Ona tańczy dla mnie|2012|ld
Sławomir|Miłość w Zakopanem|2017|ld
Masters|Żono moja|2008|ld
The Beatles|She Loves You|1963|pr
The Beatles|I Want to Hold Your Hand|1963|pr
The Beatles|Twist and Shout|1963|pr
The Beatles|A Hard Day's Night|1964|pr
The Beatles|Yellow Submarine|1966|p
The Beatles|Come Together|1969|r
The Rolling Stones|Jumpin' Jack Flash|1968|r
The Who|My Generation|1965|r
Bob Dylan|Blowin' in the Wind|1963|p
The Beach Boys|Wouldn't It Be Nice|1966|p
The Righteous Brothers|You've Lost That Lovin' Feelin'|1964|p
The Ronettes|Be My Baby|1963|p
The Temptations|My Girl|1964|p
Martha & The Vandellas|Dancing in the Street|1964|p
Johnny Cash|Ring of Fire|1963|p
Dusty Springfield|Son of a Preacher Man|1968|p
Jefferson Airplane|Somebody to Love|1967|r
Steppenwolf|Born to Be Wild|1968|r
Big Brother & The Holding Company|Piece of My Heart|1968|r
The Troggs|Wild Thing|1966|r
The Spencer Davis Group|Gimme Some Lovin'|1966|r
Sam Cooke|A Change Is Gonna Come|1964|p
Ray Charles|Hit the Road Jack|1961|p
Elvis Presley|Return to Sender|1962|p
Simon & Garfunkel|The Boxer|1969|p
Cream|Sunshine of Your Love|1967|r
The Jimi Hendrix Experience|All Along the Watchtower|1968|r
The Doors|Break On Through (To the Other Side)|1967|r
Bee Gees|To Love Somebody|1967|p
Engelbert Humperdinck|Release Me|1967|p
Tom Jones|Delilah|1968|p
Dean Martin|Everybody Loves Somebody|1964|p
Henry Mancini|The Pink Panther Theme|1964|f
Ennio Morricone|The Ecstasy of Gold|1966|f
Stevie Wonder|Signed, Sealed, Delivered I'm Yours|1970|p
Led Zeppelin|Immigrant Song|1970|r
Black Sabbath|Paranoid|1970|r
Queen|Killer Queen|1974|r
Queen|Somebody to Love|1976|r
ABBA|SOS|1975|p
ABBA|Fernando|1976|p
ABBA|Money, Money, Money|1976|p
ABBA|Chiquitita|1979|p
Elton John|Tiny Dancer|1971|p
Elton John|Bennie and the Jets|1973|p
Bee Gees|How Deep Is Your Love|1977|pf
Donna Summer|Hot Stuff|1979|p
Michael Jackson|Rock with You|1979|p
Hot Chocolate|You Sexy Thing|1975|p
KC & The Sunshine Band|That's the Way (I Like It)|1975|p
The Jacksons|Blame It on the Boogie|1978|p
Barry White|You're the First, the Last, My Everything|1974|p
Marvin Gaye|What's Going On|1971|p
Marvin Gaye|Let's Get It On|1973|p
Al Green|Let's Stay Together|1971|p
Bill Withers|Ain't No Sunshine|1971|p
Bill Withers|Lean on Me|1972|p
Stevie Wonder|Isn't She Lovely|1976|p
Fleetwood Mac|Landslide|1975|r
Fleetwood Mac|Rhiannon|1975|r
Eagles|Take It Easy|1972|r
Boston|More Than a Feeling|1976|r
Kansas|Carry On Wayward Son|1976|r
Foreigner|Cold as Ice|1977|r
Meat Loaf|Paradise by the Dashboard Light|1977|r
Billy Joel|Piano Man|1973|p
Billy Joel|Just the Way You Are|1977|p
Rod Stewart|Maggie May|1971|r
Rod Stewart|Sailing|1975|p
T. Rex|Get It On|1971|r
Sweet|The Ballroom Blitz|1973|r
Slade|Merry Xmas Everybody|1973|r
Suzi Quatro|Can the Can|1973|r
David Bowie|Life on Mars?|1971|r
Lou Reed|Walk on the Wild Side|1972|r
Ramones|Blitzkrieg Bop|1976|r
Bob Marley & The Wailers|Three Little Birds|1977|p
Bob Marley & The Wailers|Jamming|1977|p
Toto|Hold the Line|1978|r
The Knack|My Sharona|1979|r
The Buggles|Video Killed the Radio Star|1979|p
Gary Numan|Cars|1979|p
Boney M.|Sunny|1976|p
Boney M.|Ma Baker|1977|p
Smokie|Living Next Door to Alice|1976|p
Baccara|Yes Sir, I Can Boogie|1977|p
Dschinghis Khan|Dschinghis Khan|1979|p
Joe Dassin|L'été indien|1975|p
Mungo Jerry|In the Summertime|1970|p
Middle of the Road|Chirpy Chirpy Cheep Cheep|1970|p
Bruce Springsteen|Born to Run|1975|r
Bill Conti|Gonna Fly Now|1976|f
John Travolta & Olivia Newton-John|Summer Nights|1978|pf
Lipps Inc.|Funkytown|1979|p
Kool & The Gang|Celebration|1980|p
Diana Ross|Upside Down|1980|p
Michael Jackson|Billie Jean|1982|p
Michael Jackson|Beat It|1982|pr
Michael Jackson|Thriller|1982|p
Michael Jackson|Smooth Criminal|1987|p
Madonna|Material Girl|1984|p
Madonna|Papa Don't Preach|1986|p
Madonna|La Isla Bonita|1986|p
Whitney Houston|How Will I Know|1985|p
Whitney Houston|Greatest Love of All|1985|p
Prince & The Revolution|When Doves Cry|1984|p
Prince & The Revolution|Kiss|1986|p
Cyndi Lauper|Time After Time|1983|p
Tears for Fears|Shout|1984|p
Duran Duran|Rio|1982|p
George Michael|Faith|1987|p
Phil Collins|Another Day in Paradise|1989|p
Genesis|Invisible Touch|1986|r
Dire Straits|Money for Nothing|1985|r
Dire Straits|Walk of Life|1985|r
Bon Jovi|You Give Love a Bad Name|1986|r
Def Leppard|Pour Some Sugar on Me|1987|r
Guns N' Roses|Welcome to the Jungle|1987|r
Guns N' Roses|Paradise City|1987|r
Metallica|Master of Puppets|1986|r
Metallica|One|1988|r
Iron Maiden|Run to the Hills|1982|r
Iron Maiden|The Trooper|1983|r
Journey|Don't Stop Believin'|1981|r
Toto|Rosanna|1982|r
Michael Sembello|Maniac|1983|pf
Limahl|Never Ending Story|1984|pf
Glenn Frey|The Heat Is On|1984|pf
Harold Faltermeyer|Axel F|1984|pf
Joe Esposito|You're the Best|1984|pf
Tina Turner|We Don't Need Another Hero (Thunderdome)|1985|pf
Cutting Crew|(I Just) Died in Your Arms|1986|p
Kim Carnes|Bette Davis Eyes|1981|p
Soft Cell|Tainted Love|1981|p
The Human League|Don't You Want Me|1981|p
New Order|Blue Monday|1983|p
The Cure|Boys Don't Cry|1979|r
The Cure|Just Like Heaven|1987|r
U2|Sunday Bloody Sunday|1983|r
U2|I Still Haven't Found What I'm Looking For|1987|r
INXS|Need You Tonight|1987|r
Belinda Carlisle|Heaven Is a Place on Earth|1987|p
The Bangles|Walk Like an Egyptian|1986|p
The Bangles|Eternal Flame|1988|p
Starship|Nothing's Gonna Stop Us Now|1987|p
Billy Ocean|Get Outta My Dreams, Get Into My Car|1988|p
Kylie Minogue|The Loco-Motion|1988|p
Bananarama|Venus|1986|p
Erasure|A Little Respect|1988|p
Alphaville|Big in Japan|1984|p
Alphaville|Forever Young|1984|p
Nena|99 Luftballons|1983|p
Sabrina|Boys (Summertime Love)|1987|p
Samantha Fox|Touch Me (I Want Your Body)|1986|p
Baltimora|Tarzan Boy|1985|p
Yazoo|Only You|1982|p
Kajagoogoo|Too Shy|1983|p
Lionel Richie|All Night Long (All Night)|1983|p
Salt-N-Pepa|Push It|1987|h
Tone Lōc|Wild Thing|1988|h
Young MC|Bust a Move|1989|h
De La Soul|Me Myself and I|1989|h
Eric B. & Rakim|Paid in Full|1987|h
LL Cool J|Mama Said Knock You Out|1990|h
Nirvana|Come as You Are|1991|r
Nirvana|Heart-Shaped Box|1993|r
Pearl Jam|Alive|1991|r
Pearl Jam|Jeremy|1991|r
Soundgarden|Black Hole Sun|1994|r
Alice in Chains|Man in the Box|1990|r
Bon Jovi|Always|1994|r
Aerosmith|Crazy|1993|r
Aerosmith|Cryin'|1993|r
Guns N' Roses|Don't Cry|1991|r
Roxette|Joyride|1991|p
Mariah Carey|Vision of Love|1990|p
Mariah Carey|Fantasy|1995|p
Céline Dion|Because You Loved Me|1996|pf
Céline Dion & Peabo Bryson|Beauty and the Beast|1991|pf
Elton John|Circle of Life|1994|pf
Bon Jovi|Blaze of Glory|1990|rf
Boyz II Men|End of the Road|1992|pf
Toni Braxton|Un-Break My Heart|1996|p
Destiny's Child|Say My Name|1999|p
Jennifer Lopez|If You Had My Love|1999|p
Enrique Iglesias|Bailamos|1999|pf
Santana|Smooth (feat. Rob Thomas)|1999|pr
Lenny Kravitz|Are You Gonna Go My Way|1993|r
Lenny Kravitz|Fly Away|1998|r
Bryan Adams|Please Forgive Me|1993|p
Take That|Back for Good|1995|p
Spice Girls|2 Become 1|1996|p
Spice Girls|Spice Up Your Life|1997|p
All Saints|Never Ever|1997|p
Oasis|Don't Look Back in Anger|1995|r
Oasis|Champagne Supernova|1995|r
Blur|Parklife|1994|r
Pulp|Common People|1995|r
The Cardigans|Lovefool|1996|pf
Meredith Brooks|Bitch|1997|pr
Sheryl Crow|All I Wanna Do|1993|p
Goo Goo Dolls|Iris|1998|rf
Third Eye Blind|Semi-Charmed Life|1997|r
Ace of Base|The Sign|1993|p
Corona|The Rhythm of the Night|1993|p
Culture Beat|Mr. Vain|1993|p
SNAP!|Rhythm Is a Dancer|1992|p
La Bouche|Be My Lover|1995|p
Mr. President|Coco Jamboo|1996|p
Gala|Freed from Desire|1996|p
Sash!|Ecuador|1997|p
Robert Miles|Children|1995|p
Moby|Why Does My Heart Feel So Bad?|1999|p
Fatboy Slim|Praise You|1998|p
Fatboy Slim|Right Here, Right Now|1998|p
The Prodigy|Breathe|1996|r
Daft Punk|Around the World|1997|p
Stardust|Music Sounds Better with You|1998|p
Madonna|Ray of Light|1998|p
Backstreet Boys|As Long as You Love Me|1997|p
Backstreet Boys|Larger than Life|1999|p
Westlife|Flying Without Wings|1999|p
Dr. Dre|Nuthin' but a "G" Thang (feat. Snoop Dogg)|1992|h
Warren G & Nate Dogg|Regulate|1994|hf
Montell Jordan|This Is How We Do It|1995|h
Puff Daddy & Faith Evans|I'll Be Missing You (feat. 112)|1997|h
Lauryn Hill|Doo Wop (That Thing)|1998|h
Cypress Hill|Insane in the Brain|1993|h
Arrested Development|Tennessee|1992|h
2Pac|Dear Mama|1995|h
Nas|N.Y. State of Mind|1994|h
JAY-Z|Hard Knock Life (Ghetto Anthem)|1998|h
Will Smith|Gettin' Jiggy Wit It|1997|h
Will Smith|Wild Wild West (feat. Dru Hill & Kool Moe Dee)|1999|hf
Britney Spears|Oops!...I Did It Again|2000|p
*NSYNC|Bye Bye Bye|2000|p
OutKast|Ms. Jackson|2000|h
Eminem|Stan (feat. Dido)|2000|h
Missy Elliott|Get Ur Freak On|2001|h
Missy Elliott|Work It|2002|h
Nelly|Dilemma (feat. Kelly Rowland)|2002|h
Kanye West|Heartless|2008|h
T.I.|Whatever You Like|2008|h
Sean Kingston|Beautiful Girls|2007|p
Akon|Lonely|2004|p
Usher|Burn|2004|p
Justin Timberlake|My Love (feat. T.I.)|2006|p
Rihanna|SOS|2006|p
Rihanna|Don't Stop the Music|2007|p
Rihanna|Disturbia|2008|p
Beyoncé|Irreplaceable|2006|p
Alicia Keys|Fallin'|2001|p
Alicia Keys|No One|2007|p
Christina Aguilera|Dirrty (feat. Redman)|2002|p
Christina Aguilera|Beautiful|2002|p
Christina Aguilera, Lil' Kim, Mýa & P!nk|Lady Marmalade|2001|pf
Britney Spears|Womanizer|2008|p
Britney Spears|Circus|2008|p
Kelly Clarkson|Because of You|2004|p
Avril Lavigne|Sk8er Boi|2002|pr
P!nk|Get the Party Started|2001|p
The Black Eyed Peas|Pump It|2005|ph
The Black Eyed Peas|Boom Boom Pow|2009|ph
Gwen Stefani|Hollaback Girl|2004|p
Nelly Furtado|I'm Like a Bird|2000|p
Norah Jones|Don't Know Why|2002|p
Coldplay|Fix You|2005|r
Keane|Somewhere Only We Know|2004|r
The Fray|How to Save a Life|2005|r
Daniel Powter|Bad Day|2005|p
MIKA|Grace Kelly|2007|p
Mark Ronson|Valerie (feat. Amy Winehouse)|2007|p
Adele|Chasing Pavements|2008|p
Kings of Leon|Sex on Fire|2008|r
The Killers|Somebody Told Me|2004|r
The Killers|Human|2008|r
Kaiser Chiefs|Ruby|2007|r
Muse|Starlight|2006|r
Green Day|American Idiot|2004|r
Green Day|Wake Me Up When September Ends|2004|r
Linkin Park|What I've Done|2007|r
My Chemical Romance|Welcome to the Black Parade|2006|r
Fall Out Boy|Sugar, We're Goin Down|2005|r
Paramore|Misery Business|2007|r
Red Hot Chili Peppers|Can't Stop|2002|r
Red Hot Chili Peppers|Dani California|2006|r
Foo Fighters|Best of You|2005|r
System of a Down|Toxicity|2001|r
Rammstein|Amerika|2004|r
Nickelback|Rockstar|2005|r
Shakira|La Tortura (feat. Alejandro Sanz)|2005|p
Shakira|She Wolf|2009|p
Juanes|La Camisa Negra|2004|p
Enrique Iglesias|Hero|2001|p
Kylie Minogue|Spinning Around|2000|p
Sugababes|Push the Button|2005|p
Junior Senior|Move Your Feet|2002|p
Benny Benassi|Satisfaction|2002|p
Eric Prydz|Call on Me|2004|p
Basshunter|Boten Anna|2006|p
DJ Ötzi|Hey Baby (Uhh, Ahh)|2000|p
Bomfunk MC's|Freestyler|1999|ph
Lady Gaga|Just Dance (feat. Colby O'Donis)|2008|p
Lady Gaga|Paparazzi|2008|p
Lady Gaga|Telephone (feat. Beyoncé)|2009|p
Katy Perry|Hot n Cold|2008|p
Flo Rida|Right Round|2009|h
Kesha|TiK ToK|2009|p
Owl City|Fireflies|2009|p
Taio Cruz|Dynamite|2010|p
Daddy Yankee|Gasolina|2004|ph
Chris Cornell|You Know My Name|2006|rf
Madonna|Die Another Day|2002|pf
Jack White & Alicia Keys|Another Way to Die|2008|rf
Miley Cyrus|The Climb|2009|pf
Bruno Mars|Grenade|2010|p
Bruno Mars|Treasure|2013|p
Bruno Mars|24K Magic|2016|p
Bruno Mars|That's What I Like|2016|p
Silk Sonic|Leave the Door Open|2021|p
Adele|Set Fire to the Rain|2011|p
Adele|Easy on Me|2021|p
Rihanna|Only Girl (In the World)|2010|p
Rihanna|Work (feat. Drake)|2016|p
Katy Perry|Teenage Dream|2010|p
Katy Perry|Dark Horse (feat. Juicy J)|2013|p
Lady Gaga|Born This Way|2011|p
Lady Gaga|Hold My Hand|2022|pf
Maroon 5|This Love|2002|p
Maroon 5|She Will Be Loved|2002|p
Maroon 5|Moves like Jagger (feat. Christina Aguilera)|2011|p
Maroon 5|Payphone (feat. Wiz Khalifa)|2012|p
Maroon 5|Sugar|2014|p
One Direction|What Makes You Beautiful|2011|p
One Direction|Story of My Life|2013|p
Justin Bieber|Love Yourself|2015|p
Justin Bieber|Peaches (feat. Daniel Caesar & Giveon)|2021|p
The Kid LAROI & Justin Bieber|STAY|2021|p
Ed Sheeran|Photograph|2014|p
Ed Sheeran|Bad Habits|2021|p
Sam Smith|Stay with Me|2014|p
Sam Smith & Kim Petras|Unholy|2022|p
John Legend|All of Me|2013|p
Meghan Trainor|All About That Bass|2014|p
Ariana Grande|Problem (feat. Iggy Azalea)|2014|p
Ariana Grande|thank u, next|2018|p
Ariana Grande|7 rings|2019|p
Cynthia Erivo & Ariana Grande|Defying Gravity|2024|pf
Taylor Swift|We Are Never Ever Getting Back Together|2012|p
Taylor Swift|Look What You Made Me Do|2017|p
Charlie Puth|Attention|2017|p
Shawn Mendes|Stitches|2015|p
Shawn Mendes|Treat You Better|2016|p
Clean Bandit|Symphony (feat. Zara Larsson)|2017|p
Kygo & Selena Gomez|It Ain't Me|2017|p
Kygo|Firestone (feat. Conrad Sewell)|2014|p
The Chainsmokers|Closer (feat. Halsey)|2016|p
The Chainsmokers|Don't Let Me Down (feat. Daya)|2016|p
Avicii|Hey Brother|2013|p
Avicii|The Nights|2014|p
Martin Garrix|Animals|2013|p
Swedish House Mafia|Don't You Worry Child (feat. John Martin)|2012|p
Lost Frequencies|Are You with Me|2014|p
Alvaro Soler|El Mismo Sol|2015|p
Alvaro Soler|Sofia|2016|p
Enrique Iglesias|Bailando (feat. Descemer Bueno & Gente de Zona)|2014|p
J Balvin & Willy William|Mi Gente|2017|p
Daddy Yankee|Con Calma (feat. Snow)|2019|p
Bad Bunny|Tití Me Preguntó|2022|p
ROSALÍA|DESPECHÁ|2022|p
Shakira & Bizarrap|Shakira: Bzrp Music Sessions, Vol. 53|2023|p
Imagine Dragons|Demons|2012|r
Imagine Dragons|Thunder|2017|p
Imagine Dragons|Bones|2022|r
twenty one pilots|Heathens|2016|rf
Panic! At the Disco|High Hopes|2018|p
Arctic Monkeys|505|2007|r
Arctic Monkeys|R U Mine?|2012|r
The Neighbourhood|Sweater Weather|2012|r
Lorde|Green Light|2017|p
Billie Eilish|ocean eyes|2016|p
Billie Eilish & Khalid|lovely|2018|p
Billie Eilish|Happier Than Ever|2021|p
Billie Eilish|LUNCH|2024|p
Lana Del Rey|Young and Beautiful|2013|pf
Sia|Unstoppable|2016|p
Lizzo|Truth Hurts|2017|ph
Lizzo|About Damn Time|2022|p
Doja Cat|Kiss Me More (feat. SZA)|2021|p
Doja Cat|Paint The Town Red|2023|ph
Harry Styles|Sign of the Times|2017|pr
The Weeknd|The Hills|2015|p
The Weeknd|Save Your Tears|2020|p
Post Malone|Congratulations (feat. Quavo)|2016|h
Post Malone|rockstar (feat. 21 Savage)|2017|h
Drake|In My Feelings|2018|h
Kendrick Lamar|Alright|2015|h
Kendrick Lamar & SZA|luther|2024|h
Eminem|Not Afraid|2010|h
Eminem|Godzilla (feat. Juice WRLD)|2020|h
Juice WRLD|Lucid Dreams|2018|h
XXXTENTACION|SAD!|2018|h
Cardi B|I Like It (feat. Bad Bunny & J Balvin)|2018|h
Megan Thee Stallion|Savage|2020|h
DaBaby|ROCKSTAR (feat. Roddy Ricch)|2020|h
Roddy Ricch|The Box|2019|h
Lil Uzi Vert|XO Tour Llif3|2017|h
Lil Nas X & Jack Harlow|INDUSTRY BABY|2021|h
Pitbull|Give Me Everything (feat. Ne-Yo, Afrojack & Nayer)|2011|p
Pitbull|Timber (feat. Kesha)|2013|p
Jason Derulo|Talk Dirty (feat. 2 Chainz)|2013|p
Ellie Goulding|Love Me Like You Do|2015|pf
Hugh Jackman|The Greatest Show|2017|pf
Keala Settle|This Is Me|2017|pf
Zac Efron & Zendaya|Rewrite the Stars|2017|pf
Auliʻi Cravalho|How Far I'll Go|2016|pf
Hans Zimmer|Time|2010|f
Dua Lipa|Physical|2020|p
BTS|Dynamite|2020|p
BTS|Butter|2021|p
Olivia Rodrigo|deja vu|2021|p
Steve Lacy|Bad Habit|2022|p
Rema & Selena Gomez|Calm Down|2022|p
Tate McRae|greedy|2023|p
Noah Kahan|Stick Season|2022|p
Zach Bryan|Something in the Orange|2022|p
Morgan Wallen|Last Night|2023|p
Shaboozey|A Bar Song (Tipsy)|2024|p
Sabrina Carpenter|Please Please Please|2024|p
Chappell Roan|HOT TO GO!|2023|p
Gracie Abrams|That's So True|2024|p
Charli xcx|360|2024|p
Djo|End of Beginning|2022|pr
Alex Warren|Ordinary|2025|p
Lady Gaga|Abracadabra|2025|p
2 Plus 1|Chodź, pomaluj mój świat|1972|lp
Marek Grechuta & Anawa|Korowód|1971|lp
Anna Jantar|Nic nie może wiecznie trwać|1979|lp
Maanam|Krakowski spleen|1983|lr
Lady Pank|Kryzysowa narzeczona|1983|lr
Kult|Arahja|1988|lr
Kult|Polska|1987|lr
Wilki|Son of the Blue Sky|1992|lr
Kazik|12 groszy|1997|lr
Kayah & Goran Bregović|Śpij kochanie, śpij|1999|lp
Paktofonika|Chwile ulotne|2000|lh
Myslovitz|Scenariusz dla moich sąsiadów|1997|lr
Ich Troje|Keine Grenzen - Żadnych granic|2003|lp
Blue Café|Love Song|2003|lp
Brodka|Granda|2010|lp
Donatan & Cleo|My Słowianie|2013|lh
Dawid Podsiadło|W dobrą stronę|2015|lp
Dawid Podsiadło|Trójkąty i kwadraty|2013|lp
Margaret|Cool Me Down|2016|lp
Kasia Moś|Flashlight|2017|lp
Dawid Podsiadło|Nie ma fal|2018|lp
Męskie Granie Orkiestra 2018|Początek|2018|lp
Roksana Węgiel|Anyone I Want to Be|2018|lp
Mata|100 dni do matury|2020|lh
Męskie Granie Orkiestra 2019|Sobie i wam|2019|lp
Tulia|Fire of Love (Pali się)|2019|lp
Viki Gabor|Superhero|2019|lp
Męskie Granie Orkiestra 2021|I ciebie też, bardzo|2021|lp
Ochman|River|2022|lp
Czerwone Gitary|Nie zadzieraj nosa|1966|lp
Czerwone Gitary|Biały krzyż|1968|lp
Czerwone Gitary|Anna Maria|1968|lp
Skaldowie|Wszystko mi mówi, że mnie ktoś pokochał|1968|lp
Skaldowie|Prześliczna wiolonczelistka|1969|lp
Trubadurzy|Kasia|1968|lp
Karin Stanek|Jimmy Joe|1962|lp
Czesław Niemen|Sen o Warszawie|1966|lr
Maryla Rodowicz|Wsiąść do pociągu byle jakiego|1978|lp
Maryla Rodowicz|Niech żyje bal|1984|lp
Maryla Rodowicz|Jadą wozy kolorowe|1970|lp
Anna Jantar|Radość najpiękniejszych lat|1977|lp
Krzysztof Krawczyk|Bo jesteś Ty|2002|lp
Zbigniew Wodecki|Zacznij od Bacha|1978|lp
Wojciech Gąssowski|Gdzie się podziały tamte prywatki|1989|lp
Marek Grechuta & Anawa|Dni, których nie znamy|1971|lp
Budka Suflera|Jest taki samotny dom|1975|lr
Budka Suflera|Bal wszystkich świętych|2000|lr
Perfect|Nie płacz Ewka|1981|lr
Perfect|Chcemy być sobą|1981|lr
Perfect|Autobiografia|1982|lr
Perfect|Niepokonani|1997|lr
Republika|Biała flaga|1982|lr
Republika|Telefony|1982|lr
Lady Pank|Tańcz głupia, tańcz|1982|lr
Lady Pank|Stacja Warszawa|2004|lr
Maanam|Boskie Buenos|1980|lr
Maanam|Cykady na Cykladach|1981|lr
Lombard|Przeżyj to sam|1982|lr
Kombi|Black and White|1985|lp
Bajm|Co mi Panie dasz|1983|lp
Bajm|Biała armia|1989|lp
Dżem|Wehikuł czasu|1989|lr
Dżem|List do M.|1991|lr
Big Cyc|Berlin Zachodni|1990|lr
T.Love|King|1992|lr
Andrzej Zaucha|Byłaś serca biciem|1989|lp
Ryszard Rynkowski|Jedzie pociąg z daleka|1993|lp
Hey|Zazdrość|1993|lr
Hey|Moja i twoja nadzieja|1993|lr
Edyta Górniak|Jestem kobietą|1994|lp
Varius Manx|Zanim zrozumiesz|1994|lp
Golden Life|24.11.94|1995|lr
Natalia Kukulska|Im więcej ciebie, tym mniej|1997|lp
Edyta Bartosiewicz|Skłamałam|1997|lr
Kayah|Supermenka|1997|lp
Golec uOrkiestra|Ściernisco|2000|lp
Ich Troje|Powiedz|2001|lp
Kasia Kowalska|Antidotum|2002|lp
Virgin|Dżaga|2004|lp
Coma|Spadam|2004|lr
Happysad|Zanim pójdę|2004|lr
Kombii|Pokolenie|2004|lp
Andrzej Piaseczny|Z głębi duszy|2005|lp
Ania Dąbrowska|Trudno mi się przyznać|2006|lp
Feel|No pokaż na co cię stać|2007|lp
Doda|Nie daj się|2008|lp
Mrozu|Miliony monet|2009|lp
Ewa Farna|Ewakuacja|2010|lp
Zakopower|Boso|2011|lp
Kamil Bednarek|Cisza|2012|lp
Sylwia Grzeszczak|Księżniczka|2013|lp
Organek|Głupi ja|2014|lr
Kortez|Od dawna już wiem|2015|lp
Krzysztof Zalewski|Miłość miłość|2016|lp
Kwiat Jabłoni|Wodymidaj|2019|lp
Ralph Kaminski|Kosmiczne energie|2019|lp
sanah|Melodia|2020|lp
sanah & Dawid Podsiadło|Ostatnia nadzieja|2022|lp
Kaliber 44|Plus i minus|1996|lh
O.S.T.R.|Tabasko|2002|lh
Pezet/Noon|Ukryty w mieście krzyk|2002|lh
Sokół feat. Pono|W aucie|2007|lh
Taco Hemingway|Deszcz na betonie|2016|lh
Taconafide|Tamagotchi|2018|lh
Bedoes & Kubi Producent|Kwiat polskiej młodzieży|2018|lh
Top One|Biały miś|1990|ld
Marlena Drozdowska & Marek Kondrat|Mydełko Fa|1991|ld
Akcent|Życie to są chwile|1994|ld
Akcent|Mała figlarka|1994|ld
Shazza|Bierz co chcesz|1995|ld
Skaner|Lato w Kołobrzegu|1998|ld
Boys|Ostatni dzień, ostatnia noc|1999|ld
Andre|Ale ale Aleksandra|2013|ld
Czadoman|Ruda tańczy jak szalona|2014|ld
Sławomir|Megiera|2015|ld
Exaited|Dziś ci to powiem|2016|ld
Skolim|Wyglądasz idealnie|2022|ld
Łobuzy feat. Zenon Martyniuk|Mandacik|2025|ld
Hanka Ordonówna|Miłość ci wszystko wybaczy|1933|lp
Mieczysław Fogg|To ostatnia niedziela|1935|lp
Eugeniusz Bodo|Umówiłem się z nią na dziewiątą|1937|lp
Sława Przybylska|Pamiętasz, była jesień|1958|lp
Karin Stanek|Malowana lala|1962|lp
Filipinki|Wala twist|1964|lp
Helena Majdaniec|Rudy rydz|1963|lp
Piotr Szczepanik|Kochać|1966|lp
Czerwone Gitary|Matura|1966|lp
Katarzyna Sobczyk|O mnie się nie martw|1964|lp
Czerwone Gitary|Nikt na świecie nie wie|1967|lp
Katarzyna Sobczyk|Trzynastego|1967|lp
Czerwone Gitary|Takie ładne oczy|1966|lp
Czerwone Gitary|Płoną góry, płoną lasy|1970|lp
Piotr Szczepanik|Żółte kalendarze|1965|lp
Irena Santor|Powrócisz tu|1966|lp
Ewa Demarczyk|Karuzela z madonnami|1962|lp
Czesław Niemen|Wspomnienie|1967|lr
Ewa Demarczyk|Grande valse brillante|1964|lp
Tercet Egzotyczny|Pamelo, żegnaj|1966|lp
Czerwone Gitary|Historia jednej znajomości|1966|lp
Breakout|Gdybyś kochał, hej!|1969|lr
Skaldowie|Medytacje wiejskiego listonosza|1968|lp
Czerwone Gitary|Dozwolone do lat 18|1968|lp
Breakout|Kiedy byłem małym chłopcem|1971|lr
Alibabki|Kwiat jednej nocy|1969|lp
Marek Grechuta & Anawa|Będziesz moją panią|1969|lp
Krzysztof Klenczon i Trzy Korony|10 w skali Beauforta|1970|lp
Stan Borys|Jaskółka uwięziona|1973|lp
Wojciech Gąssowski|Zielone wzgórza nad Soliną|1967|lp
Maryla Rodowicz|Futbol, futbol, futbol|1974|lp
Andrzej Dąbrowski|Do zakochania jeden krok|1972|lp
Bogusław Mec|Jej portret|1972|lp
Grażyna Łobaszewska|Czas nas uczy pogody|1980|lp
Danuta Rinn|Gdzie ci mężczyźni|1974|lp
Irena Jarocka|Motylem jestem|1976|lp
Krzysztof Krawczyk|Byle było tak|1976|lp
Maryla Rodowicz|Sing-Sing|1976|lp
Alicja Majewska|Jeszcze się tam żagiel bieli|1980|lp
Halina Frąckowiak & Grupa ABC|Napisz, proszę|1969|lp
Maryla Rodowicz|Kolorowe jarmarki|1977|lp
Krystyna Prońko|Małe tęsknoty|1980|lp
Jacek Kaczmarski|Mury|1978|lp
Marek Grechuta|Ocalić od zapomnienia|1971|lp
Zbigniew Wodecki|Pszczółka Maja|1979|lp
Vox|Bananowy song|1980|lp
Izabela Trojanowska|Wszystko czego dziś chcę|1980|lp
Krystyna Prońko|Jesteś lekiem na całe zło|1983|lp
Perfect|Ale wkoło jest wesoło|1981|lr
Krzysztof Krawczyk|Ostatni raz zatańczysz ze mną|1986|lp
Seweryn Krajewski|Uciekaj, moje serce|1982|lp
Kombi|Za ciosem cios|1985|lp
Ewa Bem|Żyj kolorowo|1979|lp
Krystyna Giżowska|Przeżyłam z tobą tyle lat|1987|lp
Budka Suflera|Za ostatni grosz|1982|lr
Lady Pank|Mała Lady Punk|1982|lr
Republika|Mamona|1998|lr
Republika|Śmierć w bikini|1983|lr
Oddział Zamknięty|Andzia i ja|1983|lr
Oddział Zamknięty|Party|1983|lr
TSA|51|1982|lr
Lombard|Szklana pogoda|1983|lr
Bajm|Józek, nie daruję ci tej nocy|1982|lp
Dżem|Whisky|1982|lr
Andrzej Rosiewicz|Chłopcy radarowcy|1981|lp
Wanda i Banda|Nie będę Julią|1983|lp
Bajm|Piechotą do lata|1978|lp
Kapitan Nemo|Twoja Lorelei|1984|lp
Urszula|Malinowy król|1984|lp
Klaus Mitffoch|Jezu, jak się cieszę|1983|lr
Edyta Geppert|Jaka róża, taki cierń|1984|lp
Wanda i Banda|Hi-Fi|1983|lp
Krzysztof Krawczyk|Za tobą pójdę jak na bal|1986|lp
Kombi|Nasze randez-vous|1985|lp
Papa Dance|Pocztówka z wakacji|1985|lp
Maanam|Lipstick on the Glass|1984|lr
Tilt|Jeszcze będzie przepięknie|1989|lr
Papa Dance|Naj story|1986|lp
Daab|Ogrodu serce|1986|lp
Zdzisława Sośnicka|Aleja gwiazd|1987|lp
Maanam|Ta noc do innych jest niepodobna|1981|lr
Urszula|Dmuchawce, latawce, wiatr|1983|lp
Lady Pank|Zostawcie Titanica|1988|lr
Róże Europy|Jedwab|1992|lr
Lady Pank|Na co komu dziś|1994|lr
Bajm|Dwa serca, dwa smutki|1985|lp
Lombard|Taniec pingwina na szkle|1982|lr
Kult|Do Ani|1986|lr
Republika|Kombinat|1982|lr
`;
