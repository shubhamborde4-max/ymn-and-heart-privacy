import { Song, Tag } from '../types';

export const mockTags: Tag[] = [
  { id: '1', name: 'Worship', created_at: new Date().toISOString() },
  { id: '2', name: 'Praise', created_at: new Date().toISOString() },
  { id: '3', name: 'Christmas', created_at: new Date().toISOString() },
  { id: '4', name: 'Easter', created_at: new Date().toISOString() },
];

export const mockSongs: Song[] = [
  {
    id: '1',
    title_primary: 'Amazing Grace',
    title_english: 'Amazing Grace',
    lyrics_english: `Amazing grace! How sweet the sound
That saved a wretch like me!
I once was lost, but now am found;
Was blind, but now I see.

'Twas grace that taught my heart to fear,
And grace my fears relieved;
How precious did that grace appear
The hour I first believed.

Through many dangers, toils and snares,
I have already come;
'Tis grace hath brought me safe thus far,
And grace will lead me home.

The Lord has promised good to me,
His Word my hope secures;
He will my Shield and Portion be,
As long as life endures.

Yea, when this flesh and heart shall fail,
And mortal life shall cease,
I shall possess, within the veil,
A life of joy and peace.`,
    song_language: 'English',
    tags: ['1', '2'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    search_keywords: ['amazing', 'grace', 'sweet', 'sound', 'saved', 'wretch', 'lost', 'found', 'blind']
  },
  {
    id: '2',
    title_primary: 'How Great Thou Art',
    title_english: 'How Great Thou Art',
    lyrics_english: `O Lord my God, when I in awesome wonder
Consider all the worlds Thy hands have made
I see the stars, I hear the rolling thunder
Thy power throughout the universe displayed

Then sings my soul, my Savior God, to Thee
How great Thou art, how great Thou art
Then sings my soul, my Savior God, to Thee
How great Thou art, how great Thou art

When through the woods and forest glades I wander
And hear the birds sing sweetly in the trees
When I look down from lofty mountain grandeur
And hear the brook and feel the gentle breeze

Then sings my soul, my Savior God, to Thee
How great Thou art, how great Thou art
Then sings my soul, my Savior God, to Thee
How great Thou art, how great Thou art

And when I think that God, His Son not sparing
Sent Him to die, I scarce can take it in
That on the cross, my burden gladly bearing
He bled and died to take away my sin

Then sings my soul, my Savior God, to Thee
How great Thou art, how great Thou art
Then sings my soul, my Savior God, to Thee
How great Thou art, how great Thou art`,
    song_language: 'English',
    tags: ['1', '2'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    search_keywords: ['how', 'great', 'thou', 'art', 'lord', 'god', 'wonder', 'worlds', 'stars', 'thunder']
  },
  {
    id: '3',
    title_primary: 'Holy Holy Holy',
    title_english: 'Holy Holy Holy',
    lyrics_english: `Holy, holy, holy! Lord God Almighty!
Early in the morning our song shall rise to Thee;
Holy, holy, holy, merciful and mighty!
God in three Persons, blessed Trinity!

Holy, holy, holy! All the saints adore Thee,
Casting down their golden crowns around the glassy sea;
Cherubim and seraphim falling down before Thee,
Which wert, and art, and evermore shalt be.

Holy, holy, holy! though the darkness hide Thee,
Though the eye of sinful man Thy glory may not see;
Only Thou art holy; there is none beside Thee,
Perfect in power, in love, and purity.

Holy, holy, holy! Lord God Almighty!
All Thy works shall praise Thy Name, in earth, and sky, and sea;
Holy, holy, holy; merciful and mighty!
God in three Persons, blessed Trinity!`,
    song_language: 'English',
    tags: ['1', '2'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    search_keywords: ['holy', 'lord', 'god', 'almighty', 'trinity', 'saints', 'blessed']
  },
  {
    id: '4',
    title_primary: 'Great Is Thy Faithfulness',
    title_english: 'Great Is Thy Faithfulness',
    lyrics_english: `Great is Thy faithfulness, O God my Father;
There is no shadow of turning with Thee;
Thou changest not, Thy compassions, they fail not;
As Thou hast been, Thou forever will be.

Great is Thy faithfulness!
Great is Thy faithfulness!
Morning by morning new mercies I see.
All I have needed Thy hand hath provided;
Great is Thy faithfulness, Lord, unto me!

Summer and winter and springtime and harvest,
Sun, moon and stars in their courses above
Join with all nature in manifold witness
To Thy great faithfulness, mercy and love.

Great is Thy faithfulness!
Great is Thy faithfulness!
Morning by morning new mercies I see.
All I have needed Thy hand hath provided;
Great is Thy faithfulness, Lord, unto me!

Pardon for sin and a peace that endureth
Thine own dear presence to cheer and to guide;
Strength for today and bright hope for tomorrow,
Blessings all mine, with ten thousand beside!

Great is Thy faithfulness!
Great is Thy faithfulness!
Morning by morning new mercies I see.
All I have needed Thy hand hath provided;
Great is Thy faithfulness, Lord, unto me!`,
    song_language: 'English',
    tags: ['1'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    search_keywords: ['great', 'faithfulness', 'father', 'mercies', 'morning', 'compassion']
  },
  {
    id: '5',
    title_primary: 'Yeshu Naam Sunaao',
    title_english: 'Yeshu Naam Sunaao',
    title_devanagari: 'येशु नाम सुनाओ',
    lyrics_english: `Yeshu naam sunaao, Yeshu naam sunaao
Yeshu naam sunaao, jiski mahima mahan hai

Woh paak naam sunaao, jiski mahima mahan hai
Yeshu naam sunaao, jiski mahima mahan hai

Uski kripa anant hai, uska pyaar bemisaal hai
Yeshu naam sunaao, jiski mahima mahan hai

Woh hai jeevan deta, woh hai shanti deta
Yeshu naam sunaao, jiski mahima mahan hai`,
    lyrics_devanagari: `येशु नाम सुनाओ, येशु नाम सुनाओ
येशु नाम सुनाओ, जिसकी महिमा महान है

वो पाक नाम सुनाओ, जिसकी महिमा महान है
येशु नाम सुनाओ, जिसकी महिमा महान है

उसकी कृपा अनंत है, उसका प्यार बेमिसाल है
येशु नाम सुनाओ, जिसकी महिमा महान है

वो है जीवन देता, वो है शांति देता
येशु नाम सुनाओ, जिसकी महिमा महान है`,
    song_language: 'Hindi',
    tags: ['1', '2'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    search_keywords: ['yeshu', 'naam', 'sunaao', 'yesu', 'name', 'jesus', 'mahima', 'glory', 'paak', 'holy']
  },
  {
    id: '6',
    title_primary: 'Prabhu Ji Tum Itne Bade Ho',
    title_english: 'Prabhu Ji Tum Itne Bade Ho',
    title_devanagari: 'प्रभु जी तुम इतने बड़े हो',
    lyrics_english: `Prabhu ji tum itne bade ho
Prabhu ji tum itne bade ho
Daya karne wale ho
Kshama karne wale ho

Tum ho dayalu pita, tum ho karuna sagar
Ham hain baal balak tere, kripa karo prabhu ji

Prabhu ji tum itne bade ho
Prabhu ji tum itne bade ho
Daya karne wale ho
Kshama karne wale ho

Jab jab hum pareshaan hote
Tum sahara ban jaate ho
Ham chhote hain balak tere
Kripa karo prabhu ji

Prabhu ji tum itne bade ho
Prabhu ji tum itne bade ho
Daya karne wale ho
Kshama karne wale ho`,
    lyrics_devanagari: `प्रभु जी तुम इतने बड़े हो
प्रभु जी तुम इतने बड़े हो
दया करने वाले हो
क्षमा करने वाले हो

तुम हो दयालु पिता, तुम हो करुणा सागर
हम हैं बाल बालक तेरे, कृपा करो प्रभु जी

प्रभु जी तुम इतने बड़े हो
प्रभु जी तुम इतने बड़े हो
दया करने वाले हो
क्षमा करने वाले हो

जब जब हम परेशान होते
तुम सहारा बन जाते हो
हम छोटे हैं बालक तेरे
कृपा करो प्रभु जी

प्रभु जी तुम इतने बड़े हो
प्रभु जी तुम इतने बड़े हो
दया करने वाले हो
क्षमा करने वाले हो`,
    song_language: 'Hindi',
    tags: ['1'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    search_keywords: ['prabhu', 'ji', 'tum', 'bade', 'daya', 'kshama', 'lord', 'great', 'mercy', 'forgiveness']
  },
  {
    id: '7',
    title_primary: 'Khushi Khushi Mana Lo',
    title_english: 'Khushi Khushi Mana Lo',
    title_devanagari: 'खुशी खुशी मना लो',
    lyrics_english: `Khushi khushi mana lo, Yeshu ka janamdin
Khushi khushi mana lo, Yeshu ka janamdin
Gao geet khushi ke, bajao taaliyan
Yeshu aaye duniya mein, bachane papiyon ko

Woh paida hua ek chhote se gaushala mein
Woh paida hua ek chhote se gaushala mein
Swargadoot gaye tha, khushkhabri sunane
Yeshu aaye duniya mein, bachane papiyon ko

Khushi khushi mana lo, Yeshu ka janamdin
Khushi khushi mana lo, Yeshu ka janamdin`,
    lyrics_devanagari: `खुशी खुशी मना लो, येशु का जन्मदिन
खुशी खुशी मना लो, येशु का जन्मदिन
गाओ गीत खुशी के, बजाओ तालियाँ
येशु आए दुनिया में, बचाने पापियों को

वो पैदा हुआ एक छोटे से गौशाला में
वो पैदा हुआ एक छोटे से गौशाला में
स्वर्गदूत गए था, खुशखबरी सुनाने
येशु आए दुनिया में, बचाने पापियों को

खुशी खुशी मना लो, येशु का जन्मदिन
खुशी खुशी मना लो, येशु का जन्मदिन`,
    song_language: 'Hindi',
    tags: ['3'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    search_keywords: ['khushi', 'mana', 'yeshu', 'janamdin', 'christmas', 'celebrate', 'joy', 'birthday', 'jesus']
  },
  {
    id: '8',
    title_primary: 'Majha Yeshu Raja',
    title_english: 'Majha Yeshu Raja',
    title_devanagari: 'माझा येशू राजा',
    lyrics_english: `Majha Yeshu raja, majha Yeshu raja
To mala pyara, to mala pyara
Majha Yeshu raja

Tyane mala prem dile
Tyane mala jeevan dile
Tyane mala ashirwad dile
Majha Yeshu raja

Majha Yeshu raja, majha Yeshu raja
To mala pyara, to mala pyara
Majha Yeshu raja

To mahatma aahe, to dayalu aahe
To karunavan bharla aahe
Majha Yeshu raja`,
    lyrics_devanagari: `माझा येशू राजा, माझा येशू राजा
तो मला प्यारा, तो मला प्यारा
माझा येशू राजा

त्याने मला प्रेम दिले
त्याने मला जीवन दिले
त्याने मला आशीर्वाद दिले
माझा येशू राजा

माझा येशू राजा, माझा येशू राजा
तो मला प्यारा, तो मला प्यारा
माझा येशू राजा

तो महात्मा आहे, तो दयालु आहे
तो करुणावान भरला आहे
माझा येशू राजा`,
    song_language: 'Marathi',
    tags: ['1', '2'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    search_keywords: ['majha', 'yeshu', 'raja', 'my', 'jesus', 'king', 'pyara', 'dear', 'prem', 'love']
  },
  {
    id: '9',
    title_primary: 'Prabhu Yesu Tujhe Dhanyavaad',
    title_english: 'Prabhu Yesu Tujhe Dhanyavaad',
    title_devanagari: 'प्रभू येशू तुझे धन्यवाद',
    lyrics_english: `Prabhu Yesu tujhe dhanyavaad
Prabhu Yesu tujhe dhanyavaad
Tu amhala jeevit kele
Tu amhala mukt kele
Prabhu Yesu tujhe dhanyavaad

Tu amcha rakshak aahe
Tu amcha taaranhaar aahe
Tu amcha maargdarshak aahe
Prabhu Yesu tujhe dhanyavaad

Prabhu Yesu tujhe dhanyavaad
Prabhu Yesu tujhe dhanyavaad
Tu amhala jeevit kele
Tu amhala mukt kele
Prabhu Yesu tujhe dhanyavaad`,
    lyrics_devanagari: `प्रभू येशू तुझे धन्यवाद
प्रभू येशू तुझे धन्यवाद
तू आम्हाला जीवित केले
तू आम्हाला मुक्त केले
प्रभू येशू तुझे धन्यवाद

तू आमचा रक्षक आहे
तू आमचा तारणहार आहे
तू आमचा मार्गदर्शक आहे
प्रभू येशू तुझे धन्यवाद

प्रभू येशू तुझे धन्यवाद
प्रभू येशू तुझे धन्यवाद
तू आम्हाला जीवित केले
तू आम्हाला मुक्त केले
प्रभू येशू तुझे धन्यवाद`,
    song_language: 'Marathi',
    tags: ['1'],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    search_keywords: ['prabhu', 'yesu', 'dhanyavaad', 'thank', 'you', 'jesus', 'lord', 'rakshak', 'savior']
  }
];
