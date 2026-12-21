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
Nancy Sinatra|These Boots Are Made for Walkin'|1966|p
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
TLC|Waterfalls|1995|p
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
Sia|Cheap Thrills|2016|p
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
Nicki Minaj|Super Bass|2011|h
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
Lady Pank|Zawsze tam gdzie ty|1988|lr
Wilki|Baśka|1992|lr
Hey|Teksański|1993|lr
Edyta Górniak|To nie ja!|1994|lp
Varius Manx|Orła cień|1994|lp
Budka Suflera|Takie tango|1997|lr
Kayah & Goran Bregović|Prawy do lewego|1999|lp
Krzysztof Krawczyk & Goran Bregović|Mój przyjacielu|1999|lp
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
Taco Hemingway|Następna stacja|2016|lh
Dawid Podsiadło|Małomiasteczkowy|2018|lp
Mata|Patointeligencja|2019|lh
Quebonafide|BUBBLETEA (feat. Daria Zawiałow)|2019|lh
Kwiat Jabłoni|Dziś późno pójdę spać|2019|lp
sanah|Szampan|2020|lp
Young Leosia|Szklanki|2021|lh
Blanka|Solo|2023|lp
Luna|The Tower|2024|lp
Justyna Steczkowska|GAJA|2025|lp
Boys|Jesteś szalona|1997|ld
Akcent|Przez twe oczy zielone|2015|ld
Weekend|Ona tańczy dla mnie|2012|ld
Sławomir|Miłość w Zakopanem|2017|ld
Masters|Żono moja|2017|ld
`;
