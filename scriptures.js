
document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // ELEMENTS
    // =========================

    const mainMenu = document.getElementById("main-menu");
    const toggleScriptureButton = document.getElementById("toggle-scripture");
    const progressScreen = document.getElementById("progress-screen");
    const progressSummary = document.getElementById("progress-summary");
    const myProgressButton = document.getElementById("my-progress");
    const backFromProgressButton = document.getElementById("back-from-progress");
    const collectionMenu = document.getElementById("collection-menu");
    const studyMenu = document.getElementById("study-menu");
    const studyCardScreen = document.getElementById("study-card-screen");

    const startStudyButton = document.getElementById("start-study");
    const backButton = document.getElementById("back-to-menu");
    const backToCollectionsButton = document.getElementById("back-to-collections");

    const collectionContainer = document.getElementById("collection-options");
    const collectionTitle = document.getElementById("selected-collection-title");

    // Study card elements
    const scriptureReference = document.getElementById("scripture-reference");
    const scriptureCounter = document.getElementById("scripture-counter");
    const scriptureProgressBar = document.getElementById("scripture-progress-bar");
    const scriptureText = document.getElementById("scripture-text");
    const doctrinalTopic = document.getElementById("doctrinal-topic");
    const scriptureExplanation = document.getElementById("scripture-explanation");
    const keyWords = document.getElementById("key-words");
    const scriptureApplication = document.getElementById("scripture-application");
    const reflectionQuestion = document.getElementById("reflection-question");

    // Study card buttons
    const previousScriptureButton = document.getElementById("previous-scripture");
    const nextScriptureButton = document.getElementById("next-scripture");

    const randomScriptureButton = document.getElementById("random-scripture");

    const backToStudyMenuButton = document.getElementById("back-to-study-menu");
    const markStudiedButton = document.getElementById("mark-studied");


    const memorizationInstructions = document.getElementById("memorization-instructions");
    const memorizationChallenge = document.getElementById("memorization-challenge");
    const memorizationAnswer = document.getElementById("memorization-answer");
    const memorizationFeedback = document.getElementById("memorization-feedback");

    const checkAnswerButton = document.getElementById("check-answer");
    const getHintButton = document.getElementById("get-hint");
    const showAnswerButton = document.getElementById("show-answer");

    // Quiz elements
    const quizScreen = document.getElementById("quiz-screen");
    const quizCounter = document.getElementById("quiz-counter");
    const quizQuestion = document.getElementById("quiz-question");
    const quizOptions = document.getElementById("quiz-options");
    const quizFeedback = document.getElementById("quiz-feedback");

    const nextQuizQuestionButton = document.getElementById("next-quiz-question");
    const backFromQuizButton = document.getElementById("back-from-quiz");
    // =========================
    // SCRIPTURE DATA
    // =========================

    
const scripturePassages = [
    // =========================
    // OLD TESTAMENT DOCTRINAL MASTERY
    // =========================

    {
        id: "moses-1-39",
        collection: "Old Testament",
        reference: "Moses 1:39",
        keyPhrase: "This is my work and my glory—to bring to pass the immortality and eternal life of man.",
        fullText: "For behold, this is my work and my glory—to bring to pass the immortality and eternal life of man.",
        doctrinalTopic: "The Plan of Salvation",
        explanation: "Heavenly Father’s purpose is to help His children receive immortality and eternal life. Through the plan of salvation and the Atonement of Jesus Christ, we can return to live with Him.",
        keyWords: ["work", "glory", "immortality", "eternal life"],
        application: "Remember that God’s plan is centered on helping you return to Him. Look for ways to help others come unto Christ.",
        reflectionQuestion: "How does knowing God’s purpose for His children affect the way you view your life and the people around you?"
    },
    {
        id: "moses-7-18",
        collection: "Old Testament",
        reference: "Moses 7:18",
        keyPhrase: "The Lord called his people Zion, because they were of one heart and one mind.",
        fullText: "And the Lord called his people Zion, because they were of one heart and one mind, and dwelt in righteousness; and there was no poor among them.",
        doctrinalTopic: "The Plan of Salvation",
        explanation: "Zion is a people who are united in faith, righteousness, and love. They care for one another so deeply that there are no poor among them.",
        keyWords: ["Zion", "one heart", "one mind", "righteousness", "no poor"],
        application: "Build unity by serving others, including people who may feel left out or need help.",
        reflectionQuestion: "What is one thing you can do to help create more unity in your family, ward, or community?"
    },
    {
        id: "abraham-2-9-11",
        collection: "Old Testament",
        reference: "Abraham 2:9–11",
        keyPhrase: "The Lord promised Abraham that his seed would bear this ministry and Priesthood unto all nations.",
        fullText: "9 And I will make of thee a great nation, and I will bless thee above measure, and make thy name great among all nations, and thou shalt be a blessing unto thy seed after thee, that in their hands they shall bear this ministry and Priesthood unto all nations;\n\n10 And I will bless them through thy name; for as many as receive this Gospel shall be called after thy name, and shall be accounted thy seed, and shall rise up and bless thee, as their father;\n\n11 And I will bless them that bless thee, and curse them that curse thee; and in thee (that is, in thy Priesthood) and in thy seed (that is, thy Priesthood), for I give unto thee a promise that this right shall continue in thee, and in thy seed after thee (that is to say, the literal seed, or the seed of the body) shall all the families of the earth be blessed, even with the blessings of the Gospel, which are the blessings of salvation, even of life eternal.",
        doctrinalTopic: "The Plan of Salvation",
        explanation: "The Lord made a covenant with Abraham that his descendants would receive the gospel and help share its blessings with all nations. Through this covenant, all families of the earth can receive the blessings of salvation and eternal life.",
        keyWords: ["Abrahamic covenant", "seed", "Priesthood", "Gospel", "all nations"],
        application: "Look for opportunities to share the gospel and bless others through your words, service, and example.",
        reflectionQuestion: "How can you help share the blessings of the gospel with people around you?"
    },
    {
        id: "abraham-3-22-23",
        collection: "Old Testament",
        reference: "Abraham 3:22–23",
        keyPhrase: "As spirits we were organized before the world was.",
        fullText: "22 Now the Lord had shown unto me, Abraham, the intelligences that were organized before the world was; and among all these there were many of the noble and great ones;\n\n23 And God saw these souls that they were good, and he stood in the midst of them, and he said: These I will make my rulers; for he stood among those that were spirits, and he saw that they were good; and he said unto me: Abraham, thou art one of them; thou wast chosen before thou wast born.",
        doctrinalTopic: "The Plan of Salvation",
        explanation: "We lived as spirits before we were born on earth. God knew us, and He chose noble and great spirits for important purposes in His work.",
        keyWords: ["spirits", "before the world", "noble and great", "chosen"],
        application: "Remember that your life has purpose. Trust God as you seek to understand and fulfill the work He has for you.",
        reflectionQuestion: "How does knowing that you lived with Heavenly Father before birth affect how you see yourself?"
    },
    {
        id: "genesis-1-26-27",
        collection: "Old Testament",
        reference: "Genesis 1:26–27",
        keyPhrase: "God created man in his own image.",
        fullText: "26 And God said, Let us make man in our image, after our likeness: and let them have dominion over the fish of the sea, and over the fowl of the air, and over the cattle, and over all the earth, and over every creeping thing that creepeth upon the earth.\n\n27 So God created man in his own image, in the image of God created he him; male and female created he them.",
        doctrinalTopic: "The Godhead",
        explanation: "God created men and women in His image. Every person has divine worth and the potential to become more like Heavenly Father.",
        keyWords: ["image of God", "created", "male and female", "divine worth"],
        application: "Treat yourself and others with respect because every person is a child of God with divine worth.",
        reflectionQuestion: "How should knowing that every person is created in God’s image influence the way you treat others?"
    },
    {
        id: "genesis-2-24",
        collection: "Old Testament",
        reference: "Genesis 2:24",
        keyPhrase: "A man shall cleave unto his wife: and they shall be one.",
        fullText: "24 Therefore shall a man leave his father and his mother, and shall cleave unto his wife: and they shall be one flesh.",
        doctrinalTopic: "Marriage and Family",
        explanation: "Marriage between a man and a woman is ordained of God. Husband and wife are meant to make a lasting commitment and become united as they build their family together.",
        keyWords: ["cleave", "wife", "one flesh", "marriage", "family"],
        application: "Strengthen important relationships through loyalty, kindness, communication, and keeping sacred commitments.",
        reflectionQuestion: "What does it mean for spouses to become one while still respecting each other as individuals?"
    },
    {
        id: "genesis-39-9",
        collection: "Old Testament",
        reference: "Genesis 39:9",
        keyPhrase: "How then can I do this great wickedness, and sin against God?",
        fullText: "9 There is none greater in this house than I; neither hath he kept back any thing from me but thee, because thou art his wife: how then can I do this great wickedness, and sin against God?",
        doctrinalTopic: "Commandments",
        explanation: "Joseph resisted temptation because he understood that sin would be wrong against both his master and God. His example shows the importance of keeping commitments and choosing righteousness even when no one else may know.",
        keyWords: ["temptation", "wickedness", "sin against God", "integrity"],
        application: "Decide in advance how you will respond to temptation, and remember your relationship with God when making choices.",
        reflectionQuestion: "What can help you choose what is right when you are facing temptation?"
    },
    {
        id: "exodus-20-3-17",
        collection: "Old Testament",
        reference: "Exodus 20:3–17",
        keyPhrase: "The Ten Commandments",
        fullText: "3 Thou shalt have no other gods before me.\n\n4 Thou shalt not make unto thee any graven image, or any likeness of any thing that is in heaven above, or that is in the earth beneath, or that is in the water under the earth:\n\n5 Thou shalt not bow down thyself to them, nor serve them: for I the Lord thy God am a jealous God, visiting the iniquity of the fathers upon the children unto the third and fourth generation of them that hate me;\n\n6 And shewing mercy unto thousands of them that love me, and keep my commandments.\n\n7 Thou shalt not take the name of the Lord thy God in vain; for the Lord will not hold him guiltless that taketh his name in vain.\n\n8 Remember the sabbath day, to keep it holy.\n\n9 Six days shalt thou labour, and do all thy work:\n\n10 But the seventh day is the sabbath of the Lord thy God: in it thou shalt not do any work, thou, nor thy son, nor thy daughter, thy manservant, nor thy maidservant, nor thy cattle, nor thy stranger that is within thy gates:\n\n11 For in six days the Lord made heaven and earth, the sea, and all that in them is, and rested the seventh day: wherefore the Lord blessed the sabbath day, and hallowed it.\n\n12 Honour thy father and thy mother: that thy days may be long upon the land which the Lord thy God giveth thee.\n\n13 Thou shalt not kill.\n\n14 Thou shalt not commit adultery.\n\n15 Thou shalt not steal.\n\n16 Thou shalt not bear false witness against thy neighbour.\n\n17 Thou shalt not covet thy neighbour’s house, thou shalt not covet thy neighbour’s wife, nor his manservant, nor his maidservant, nor his ox, nor his ass, nor any thing that is thy neighbour’s.",
        doctrinalTopic: "Commandments",
        explanation: "The Ten Commandments teach us to love and honor God and to treat other people with respect. Keeping the commandments helps us show our devotion to God in everyday life.",
        keyWords: ["no other gods", "Sabbath", "honor parents", "truth", "commandments"],
        application: "Choose one commandment to focus on this week and identify a practical way to live it more fully.",
        reflectionQuestion: "Which of the Ten Commandments could you focus on more intentionally right now, and why?"
    },
    {
        id: "joshua-24-15",
        collection: "Old Testament",
        reference: "Joshua 24:15",
        keyPhrase: "Choose you this day whom ye will serve.",
        fullText: "",
        doctrinalTopic: "Commandments",
        explanation: "Joshua taught the Israelites to choose whom they would serve. We show that we choose the Lord through our daily decisions, priorities, and actions.",
        keyWords: ["choose", "serve", "this day", "house", "Lord"],
        application: "Make a deliberate choice each day to put the Lord first in your decisions and priorities.",
        reflectionQuestion: "What is one daily choice that shows whom you have decided to serve?"
    },
    {
        id: "psalm-24-3-4",
        collection: "Old Testament",
        reference: "Psalm 24:3–4",
        keyPhrase: "Who shall stand in his holy place? He that hath clean hands, and a pure heart.",
        fullText: "",
        doctrinalTopic: "Commandments",
        explanation: "Those who come into the Lord’s presence should have clean hands and a pure heart. We prepare to worship God by living honestly, turning away from sin, and seeking purity in our thoughts and actions.",
        keyWords: ["clean hands", "pure heart", "holy place", "honesty"],
        application: "Consider whether your actions and intentions are clean, and make changes where needed through repentance.",
        reflectionQuestion: "What is one way you can develop a purer heart and cleaner hands?"
    },
    {
        id: "proverbs-3-5-6",
        collection: "Old Testament",
        reference: "Proverbs 3:5–6",
        keyPhrase: "Trust in the Lord with all thine heart and he shall direct thy paths.",
        fullText: "",
        doctrinalTopic: "Acquiring Spiritual Knowledge",
        explanation: "We are taught to trust the Lord rather than relying only on our own understanding. As we acknowledge Him in all things, He can guide our choices and direct our paths.",
        keyWords: ["trust in the Lord", "all thine heart", "acknowledge him", "direct thy paths"],
        application: "Pray for guidance and include the Lord in your decisions, especially when you do not know what to do.",
        reflectionQuestion: "When has trusting the Lord helped you move forward without knowing every answer?"
    },
    {
        id: "isaiah-1-18",
        collection: "Old Testament",
        reference: "Isaiah 1:18",
        keyPhrase: "Though your sins be as scarlet, they shall be as white as snow.",
        fullText: "",
        doctrinalTopic: "The Atonement of Jesus Christ",
        explanation: "The Lord invites us to repent and promises that our sins can be made clean through His power. No matter how serious our sins may seem, Jesus Christ can forgive and change us as we repent.",
        keyWords: ["scarlet", "white as snow", "sins", "repentance", "clean"],
        application: "Turn to Jesus Christ when you make mistakes. Be willing to repent and trust His power to help you change.",
        reflectionQuestion: "How does this promise help you feel hope when you need to repent?"
    },
    {
        id: "isaiah-5-20",
        collection: "Old Testament",
        reference: "Isaiah 5:20",
        keyPhrase: "Woe unto them that call evil good, and good evil.",
        fullText: "",
        doctrinalTopic: "Commandments",
        explanation: "Isaiah warned against confusing good and evil. God gives commandments and truth to help us recognize right and wrong, even when the world teaches different standards.",
        keyWords: ["evil", "good", "darkness", "light", "discernment"],
        application: "Study the Lord’s teachings so you can recognize truth and make righteous choices when opinions around you differ.",
        reflectionQuestion: "What helps you distinguish between what is right and what is merely popular?"
    },
    {
        id: "isaiah-29-13-14",
        collection: "Old Testament",
        reference: "Isaiah 29:13–14",
        keyPhrase: "The restoration of the gospel is a marvellous work and a wonder.",
        fullText: "",
        doctrinalTopic: "The Restoration",
        explanation: "The Lord promised a marvelous work and a wonder. This prophecy points to the Restoration of the gospel of Jesus Christ, including the coming forth of the Book of Mormon and the restoration of divine truth and authority.",
        keyWords: ["heart", "marvellous work", "wonder", "Restoration", "gospel"],
        application: "Strengthen your testimony of the Restoration by studying the Book of Mormon and learning about the Prophet Joseph Smith.",
        reflectionQuestion: "How has the Restoration of the gospel blessed your life?"
    },
    {
        id: "isaiah-53-3-5",
        collection: "Old Testament",
        reference: "Isaiah 53:3–5",
        keyPhrase: "Surely Jesus Christ hath borne our griefs, and carried our sorrows.",
        fullText: "",
        doctrinalTopic: "The Atonement of Jesus Christ",
        explanation: "Isaiah prophesied that Jesus Christ would suffer for our griefs, sorrows, transgressions, and sins. Because of His Atonement, the Savior understands us, can heal us, and makes forgiveness and peace possible.",
        keyWords: ["griefs", "sorrows", "transgressions", "wounded", "healed"],
        application: "Turn to Jesus Christ in times of sorrow and repentance. Remember that He understands your suffering and can help you heal.",
        reflectionQuestion: "What does it mean to you that Jesus Christ has borne your griefs and sorrows?"
    },
    {
        id: "isaiah-58-6-7",
        collection: "Old Testament",
        reference: "Isaiah 58:6–7",
        keyPhrase: "The blessings of a proper fast.",
        fullText: "",
        doctrinalTopic: "Commandments",
        explanation: "A proper fast is more than going without food. The Lord asks us to loose burdens, help those who are oppressed, feed the hungry, provide shelter and clothing, and care for others.",
        keyWords: ["fast", "burdens", "oppressed", "hungry", "poor", "care"],
        application: "When you fast, pair your spiritual sacrifice with meaningful service. Look for someone whose burden you can help lighten.",
        reflectionQuestion: "How can you make your next fast more focused on helping and caring for others?"
    },
    {
        id: "isaiah-58-13-14",
        collection: "Old Testament",
        reference: "Isaiah 58:13–14",
        keyPhrase: "Turn away from doing thy pleasure on my holy day; and call the sabbath a delight.",
        fullText: "",
        doctrinalTopic: "Commandments",
        explanation: "The Sabbath is a holy day to honor the Lord. When we turn our attention to Him and make the Sabbath a delight, we can find joy in worship and draw closer to Him.",
        keyWords: ["Sabbath", "delight", "holy", "honour", "Lord"],
        application: "Plan Sabbath activities that help you worship, rest, serve, and feel closer to Heavenly Father.",
        reflectionQuestion: "What could you change to make the Sabbath more meaningful and joyful?"
    },
    {
        id: "jeremiah-1-4-5",
        collection: "Old Testament",
        reference: "Jeremiah 1:4–5",
        keyPhrase: "Before I formed thee in the belly, I ordained thee a prophet unto the nations.",
        fullText: "",
        doctrinalTopic: "Prophets and Revelation",
        explanation: "The Lord knew Jeremiah before he was born and called him to be a prophet. This passage teaches that God knows His children and calls people to fulfill His work.",
        keyWords: ["knew thee", "before birth", "sanctified", "prophet", "called"],
        application: "Trust that Heavenly Father knows you personally. Seek to recognize and fulfill the responsibilities He has given you.",
        reflectionQuestion: "How can knowing that God knows you personally give you confidence in your life’s purpose?"
    },
    {
        id: "ezekiel-3-16-17",
        collection: "Old Testament",
        reference: "Ezekiel 3:16–17",
        keyPhrase: "The prophet is a watchman unto the house of Israel.",
        fullText: "",
        doctrinalTopic: "Prophets and Revelation",
        explanation: "The Lord appointed Ezekiel as a watchman for Israel. Prophets warn, teach, and guide God’s people by sharing the messages the Lord gives them.",
        keyWords: ["watchman", "house of Israel", "hear", "warning", "prophet"],
        application: "Listen to the counsel of living prophets and take their warnings and invitations seriously.",
        reflectionQuestion: "Why is it important to listen to prophetic counsel, even when it challenges you?"
    },
    {
        id: "ezekiel-37-15-17",
        collection: "Old Testament",
        reference: "Ezekiel 37:15–17",
        keyPhrase: "The Bible and the Book of Mormon shall become one in thine hand.",
        fullText: "",
        doctrinalTopic: "The Restoration",
        explanation: "Ezekiel’s prophecy of two sticks becoming one is understood as a symbol of the Bible and the Book of Mormon coming together as witnesses of Jesus Christ. Together, they help teach the fullness of the gospel.",
        keyWords: ["two sticks", "Judah", "Joseph", "one in thine hand", "Bible", "Book of Mormon"],
        application: "Study the Bible and the Book of Mormon together and notice how both testify of Jesus Christ.",
        reflectionQuestion: "How have the Bible and the Book of Mormon strengthened your understanding of Jesus Christ?"
    },
    {
        id: "daniel-2-44-45",
        collection: "Old Testament",
        reference: "Daniel 2:44–45",
        keyPhrase: "God shall set up a kingdom, which shall never be destroyed.",
        fullText: "",
        doctrinalTopic: "The Restoration",
        explanation: "Daniel prophesied that God would establish a kingdom that would never be destroyed. The kingdom of God, restored in the latter days, will continue to grow until it fills the earth.",
        keyWords: ["kingdom of God", "never be destroyed", "stone", "mountain", "forever"],
        application: "Have confidence in the Lord’s work and take part in building His kingdom through your faith and service.",
        reflectionQuestion: "What can you do to help build the kingdom of God where you live?"
    },
    {
        id: "amos-3-7",
        collection: "Old Testament",
        reference: "Amos 3:7",
        keyPhrase: "The Lord God revealeth his secret unto his servants the prophets.",
        fullText: "",
        doctrinalTopic: "Prophets and Revelation",
        explanation: "The Lord reveals His will to His servants the prophets. Prophets help us understand God’s direction and prepare for what is to come.",
        keyWords: ["revealeth", "servants", "prophets", "Lord God"],
        application: "Make time to listen to general conference and study the words of living prophets. Choose one teaching to act on.",
        reflectionQuestion: "How has following the counsel of a prophet helped you?"
    },
    {
        id: "malachi-3-8-10",
        collection: "Old Testament",
        reference: "Malachi 3:8–10",
        keyPhrase: "The blessings of paying tithing.",
        fullText: "",
        doctrinalTopic: "Commandments",
        explanation: "The Lord teaches that paying tithing is a commandment and promises blessings to those who faithfully contribute. Tithing supports His work and shows our trust in Him.",
        keyWords: ["tithes", "offerings", "storehouse", "windows of heaven", "blessing"],
        application: "Pay tithing honestly and willingly, trusting the Lord’s promises and using your resources responsibly.",
        reflectionQuestion: "How has paying tithing helped you show trust in Heavenly Father?"
    },
    {
        id: "malachi-4-5-6",
        collection: "Old Testament",
        reference: "Malachi 4:5–6",
        keyPhrase: "Elijah shall turn the heart of the children to their fathers.",
        fullText: "",
        doctrinalTopic: "Ordinances and Covenants",
        explanation: "Malachi prophesied that Elijah would come before the great and dreadful day of the Lord and turn the hearts of fathers and children toward one another. Elijah’s return made possible the sealing power and temple work that unite families across generations.",
        keyWords: ["Elijah", "turn the heart", "fathers", "children", "families", "sealing"],
        application: "Learn about your ancestors and participate in family history and temple work as you are able.",
        reflectionQuestion: "How can family history or temple service help turn your heart toward your family?"
    }
];


// Official Old Testament Doctrinal Mastery key phrases
const officialOldTestamentKeyPhrases = {
    "moses-1-39": "God's work is to bring about our immortality and eternal life.",
    "moses-7-18": "Zion was a people united in heart and purpose.",
    "abraham-2-9-11": "Abraham's descendants would carry the ministry and Priesthood to all nations.",
    "abraham-3-22-23": "Our spirits were organized before the world existed.",
    "genesis-1-26-27": "God created mankind in His own image.",
    "genesis-2-24": "A husband and wife are joined together as one.",
    "genesis-39-9": "Choose not to commit sin against God.",
    "exodus-20-3-17": "The Ten Commandments.",
    "joshua-24-15": "Choose whom you will serve.",
    "psalm-24-3-4": "Those with clean hands and pure hearts may stand in God's holy place.",
    "proverbs-3-5-6": "Trust in the Lord, and He will guide your path.",
    "isaiah-1-18": "Though our sins are serious, the Lord can make us clean.",
    "isaiah-5-20": "Do not call evil good or good evil.",
    "isaiah-29-13-14": "The Restoration of the gospel is a marvelous work.",
    "isaiah-53-3-5": "Jesus Christ carried our griefs and sorrows.",
    "isaiah-58-6-7": "A proper fast includes helping and caring for others.",
    "isaiah-58-13-14": "Honor the Sabbath and make it a delight.",
    "jeremiah-1-4-5": "The Lord knew and called Jeremiah before his birth.",
    "ezekiel-3-16-17": "The prophet is a watchman for the house of Israel.",
    "ezekiel-37-15-17": "The Bible and Book of Mormon will become one.",
    "daniel-2-44-45": "God will establish a kingdom that will never be destroyed.",
    "amos-3-7": "The Lord reveals His will through His prophets.",
    "malachi-3-8-10": "The blessings that come from paying tithing.",
    "malachi-4-5-6": "Elijah will turn the hearts of children and fathers toward one another."
};

// Update only the Old Testament key phrases
scripturePassages.forEach(passage => {
    if (
        passage.collection === "Old Testament" &&
        officialOldTestamentKeyPhrases[passage.id]
    ) {
        passage.keyPhrase =
            officialOldTestamentKeyPhrases[passage.id];
    }
});

    // =========================
    // COMPLETE OLD TESTAMENT SCRIPTURE TEXTS
    // =========================

    const officialOldTestamentFullTexts = {

        "joshua-24-15": `15 And if it seem evil unto you to serve the Lord, choose you this day whom ye will serve; whether the gods which your fathers served that were on the other side of the flood, or the gods of the Amorites, in whose land ye dwell: but as for me and my house, we will serve the Lord.`,

        "psalm-24-3-4": `3 Who shall ascend into the hill of the Lord? or who shall stand in his holy place?

4 He that hath clean hands, and a pure heart; who hath not lifted up his soul unto vanity, nor sworn deceitfully.`,

        "proverbs-3-5-6": `5 Trust in the Lord with all thine heart; and lean not unto thine own understanding.

6 In all thy ways acknowledge him, and he shall direct thy paths.`,

        "isaiah-1-18": `18 Come now, and let us reason together, saith the Lord: though your sins be as scarlet, they shall be as white as snow; though they be red like crimson, they shall be as wool.`,

        "isaiah-5-20": `20 Woe unto them that call evil good, and good evil; that put darkness for light, and light for darkness; that put bitter for sweet, and sweet for bitter!`,

        "isaiah-29-13-14": `13 Wherefore the Lord said, Forasmuch as this people draw near me with their mouth, and with their lips do honour me, but have removed their heart far from me, and their fear toward me is taught by the precept of men:

14 Therefore, behold, I will proceed to do a marvellous work among this people, even a marvellous work and a wonder: for the wisdom of their wise men shall perish, and the understanding of their prudent men shall be hid.`,

        "isaiah-53-3-5": `3 He is despised and rejected of men; a man of sorrows, and acquainted with grief: and we hid as it were our faces from him; he was despised, and we esteemed him not.

4 Surely he hath borne our griefs, and carried our sorrows: yet we did esteem him stricken, smitten of God, and afflicted.

5 But he was wounded for our transgressions, he was bruised for our iniquities: the chastisement of our peace was upon him; and with his stripes we are healed.`,

        "isaiah-58-6-7": `6 Is not this the fast that I have chosen? to loose the bands of wickedness, to undo the heavy burdens, and to let the oppressed go free, and that ye break every yoke?

7 Is it not to deal thy bread to the hungry, and that thou bring the poor that are cast out to thy house? when thou seest the naked, that thou cover him; and that thou hide not thyself from thine own flesh?`,

        "isaiah-58-13-14": `13 If thou turn away thy foot from the sabbath, from doing thy pleasure on my holy day; and call the sabbath a delight, the holy of the Lord, honourable; and shalt honour him, not doing thine own ways, nor finding thine own pleasure, nor speaking thine own words:

14 Then shalt thou delight thyself in the Lord; and I will cause thee to ride upon the high places of the earth, and feed thee with the heritage of Jacob thy father: for the mouth of the Lord hath spoken it.`,

        "jeremiah-1-4-5": `4 Then the word of the Lord came unto me, saying,

5 Before I formed thee in the belly I knew thee; and before thou camest forth out of the womb I sanctified thee, and I ordained thee a prophet unto the nations.`,

        "ezekiel-3-16-17": `16 And it came to pass at the end of seven days, that the word of the Lord came unto me, saying,

17 Son of man, I have made thee a watchman unto the house of Israel: therefore hear the word at my mouth, and give them warning from me.`,

        "ezekiel-37-15-17": `15 The word of the Lord came again unto me, saying,

16 Moreover, thou son of man, take thee one stick, and write upon it, For Judah, and for the children of Israel his companions: then take another stick, and write upon it, For Joseph, the stick of Ephraim, and for all the house of Israel his companions:

17 And join them one to another into one stick; and they shall become one in thine hand.`,

        "daniel-2-44-45": `44 And in the days of these kings shall the God of heaven set up a kingdom, which shall never be destroyed: and the kingdom shall not be left to other people, but it shall break in pieces and consume all these kingdoms, and it shall stand for ever.

45 Forasmuch as thou sawest that the stone was cut out of the mountain without hands, and that it brake in pieces the iron, the brass, the clay, the silver, and the gold; the great God hath made known to the king what shall come to pass hereafter: and the dream is certain, and the interpretation thereof sure.`,

        "amos-3-7": `7 Surely the Lord God will do nothing, but he revealeth his secret unto his servants the prophets.`,

        "malachi-3-8-10": `8 Will a man rob God? Yet ye have robbed me. But ye say, Wherein have we robbed thee? In tithes and offerings.

9 Ye are cursed with a curse: for ye have robbed me, even this whole nation.

10 Bring ye all the tithes into the storehouse, that there may be meat in mine house, and prove me now herewith, saith the Lord of hosts, if I will not open you the windows of heaven, and pour you out a blessing, that there shall not be room enough to receive it.`,

        "malachi-4-5-6": `5 Behold, I will send you Elijah the prophet before the coming of the great and dreadful day of the Lord:

6 And he shall turn the heart of the fathers to the children, and the heart of the children to their fathers, lest I come and smite the earth with a curse.`
    };

    // Add the complete text to each matching scripture
    scripturePassages.forEach(passage => {
        if (officialOldTestamentFullTexts[passage.id]) {
            passage.fullText =
                officialOldTestamentFullTexts[passage.id];
        }
    });


    // =========================
    // COLLECTIONS
    // =========================

    const collections = [
        "Book of Mormon",
        "New Testament",
        "Old Testament",
        "Doctrine and Covenants",
        "My Collection",
        "All Collections"
    ];

    let selectedCollection = "";
    let availablePassages = [];
    let currentPassageIndex = 0;
    let selectedDifficulty = "easy";
    let hiddenWords = [];
    let shownHints = [];
    // Quiz tracking
    let quizQuestions = [];
    let currentQuizIndex = 0;
    let quizScore = 0;
    let quizAnswered = false;

    // =========================
    // DISPLAY SCRIPTURE
    // =========================

    

function displayScripture(passage) {
    scriptureReference.textContent = passage.reference;

    const studiedScriptures = JSON.parse(
        localStorage.getItem("studiedScriptures")
    ) || [];

    markStudiedButton.textContent = studiedScriptures.includes(passage.id)
        ? "✓ Already Studied"
        : "Mark as Studied";

    // Display scripture with separate paragraphs for each verse
    const scripture = passage.fullText || passage.keyPhrase;

    scriptureText.innerHTML = scripture
        .split(/\n+/)
        .map(verse => verse.trim())
        .filter(verse => verse.length > 0)
        .join("<br><br>");

    doctrinalTopic.textContent =
        passage.doctrinalTopic || "Doctrinal Topic";

    scriptureExplanation.textContent =
        passage.explanation || "Explanation coming soon.";

    keyWords.textContent = passage.keyWords.length > 0
        ? passage.keyWords.join(", ")
        : "Key words coming soon.";

    scriptureApplication.textContent =
        passage.application || "Application coming soon.";

    reflectionQuestion.textContent =
        passage.reflectionQuestion || "Reflection question coming soon.";

    // Update scripture counter
    scriptureCounter.textContent =
        `${currentPassageIndex + 1} of ${availablePassages.length}`;

    scriptureProgressBar.style.width =
        `${((currentPassageIndex + 1) / availablePassages.length) * 100}%`;
}

// Generate a memorization challenge

function generateMemorizationChallenge(passage) {
    const scripture = passage.fullText || passage.keyPhrase;

    const words = scripture.split(/(\s+)/);

    hiddenWords = [];
    shownHints = [];

    let hiddenCount;

    // Only count actual words, not verse numbers or spaces
    const hideableWords = [];

    words.forEach((word, index) => {
        if (
            word.trim() !== "" &&
            !/^\d+$/.test(word.trim())
        ) {
            hideableWords.push(index);
        }
    });

    if (selectedDifficulty === "easy") {
        hiddenCount = Math.max(1, Math.floor(hideableWords.length * 0.15));
    } else if (selectedDifficulty === "medium") {
        hiddenCount = Math.max(1, Math.floor(hideableWords.length * 0.35));
    } else if (selectedDifficulty === "hard") {
        hiddenCount = hideableWords.length;
    } else if (selectedDifficulty === "progressive") {
        hiddenCount = Math.max(1, Math.floor(hideableWords.length * 0.25));
    }

    // Randomly choose words to hide
    const shuffledWords = [...hideableWords].sort(
        () => Math.random() - 0.5
    );

    hiddenWords = shuffledWords.slice(0, hiddenCount);

    // Display the scripture with missing words
    const challengeWords = words.map((word, index) => {
        if (hiddenWords.includes(index)) {
            return "______";
        }

        return word;
    });

    memorizationChallenge.textContent = challengeWords.join("");
    memorizationAnswer.value = "";
    memorizationFeedback.textContent = "";

    memorizationInstructions.textContent =
        `Difficulty: ${selectedDifficulty.charAt(0).toUpperCase() + selectedDifficulty.slice(1)}. Fill in the missing words in order.`;
}
// Generate quiz questions
function generateQuizQuestions() {
    quizQuestions = availablePassages.map(passage => {
        const wrongAnswers = availablePassages
            .filter(other => other.id !== passage.id)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3)
            .map(other => other.reference);

        const options = [
            passage.reference,
            ...wrongAnswers
        ].sort(() => Math.random() - 0.5);

        return {
            question: passage.keyPhrase,
            answer: passage.reference,
            options: options
        };
    });

    quizQuestions.sort(() => Math.random() - 0.5);
    currentQuizIndex = 0;
    quizScore = 0;
    quizAnswered = false;
}

// Display the current quiz question
function displayQuizQuestion() {
    const currentQuestion = quizQuestions[currentQuizIndex];

    if (!currentQuestion) return;

    quizCounter.textContent =
        `Question ${currentQuizIndex + 1} of ${quizQuestions.length}`;

    quizQuestion.textContent = currentQuestion.question;

    quizOptions.innerHTML = "";
    quizFeedback.textContent = "";
    quizAnswered = false;

    currentQuestion.options.forEach(option => {
        const button = document.createElement("button");

        button.textContent = option;

        button.addEventListener("click", () => {
            if (quizAnswered) return;

            quizAnswered = true;

            if (option === currentQuestion.answer) {
                quizScore++;
                quizFeedback.textContent = "Correct! Great job!";
            } else {
                quizFeedback.textContent =
                    `Not quite! The correct answer is ${currentQuestion.answer}.`;
            }

            quizOptions.querySelectorAll("button").forEach(answerButton => {
                answerButton.disabled = true;
            });
        });

        quizOptions.appendChild(button);
    });
}

function displayProgress() {
    const studiedScriptures = JSON.parse(
        localStorage.getItem("studiedScriptures")
    ) || [];

    const totalScriptures = scripturePassages.length;
    const studiedCount = studiedScriptures.length;
    const percentage = totalScriptures === 0
        ? 0
        : Math.round((studiedCount / totalScriptures) * 100);

    progressSummary.innerHTML = `
        <h3>${studiedCount} of ${totalScriptures} Scriptures Studied</h3>
        <p>${percentage}% Complete</p>
        <div class="progress-container">
            <div style="width: ${percentage}%; height: 100%; background: #c9a44c;"></div>
        </div>
    `;
}

    // =========================
    // SCREEN NAVIGATION
    // =========================

    const screens = [
        mainMenu,
        collectionMenu,
        studyMenu,
        studyCardScreen,
        progressScreen,
        quizScreen
    ];

    function showScreen(screen) {
        screens.forEach(currentScreen => {
            currentScreen.hidden = true;
        });

        screen.hidden = false;
    }

    // =========================
    // DISPLAY COLLECTIONS
    // =========================

    function displayCollections() {
        collectionContainer.innerHTML = "";

        collections.forEach(collection => {
            const button = document.createElement("button");

            button.textContent = collection;

            button.addEventListener("click", () => {
                selectedCollection = collection;
                collectionTitle.textContent = collection;

                showScreen(studyMenu);
            });

            collectionContainer.appendChild(button);
        });
    }

    // =========================
    // BUTTON EVENTS
    // =========================

    startStudyButton.addEventListener("click", () => {
        displayCollections();
        showScreen(collectionMenu);
    });

    backButton.addEventListener("click", () => {
        showScreen(mainMenu);
    });

    backToCollectionsButton.addEventListener("click", () => {
        showScreen(collectionMenu);
    });

    myProgressButton.addEventListener("click", () => {
    displayProgress();
    showScreen(progressScreen);
    });

    backFromProgressButton.addEventListener("click", () => {
        showScreen(mainMenu);
    });
    // =========================
    // STUDY MODE SELECTION
    // =========================

    document.querySelectorAll("[data-mode]").forEach(button => {
        button.addEventListener("click", () => {

            const mode = button.dataset.mode;

            if (mode === "memorize") {

                availablePassages = scripturePassages.filter(passage =>
                    selectedCollection === "All Collections" ||
                    passage.collection === selectedCollection
                );

                if (availablePassages.length === 0) {
                    alert("There are no scripture passages in this collection yet!");
                    return;
                }

                currentPassageIndex = 0;

                displayScripture(availablePassages[currentPassageIndex]);
                showScreen(studyCardScreen);

                        } else if (mode === "quiz") {

                availablePassages = scripturePassages.filter(passage =>
                    selectedCollection === "All Collections" ||
                    passage.collection === selectedCollection
                );

                if (availablePassages.length === 0) {
                    alert("There are no scripture passages in this collection yet!");
                    return;
                }

                generateQuizQuestions();
                displayQuizQuestion();
                showScreen(quizScreen);

            } else {
                alert(`You selected ${mode} for ${selectedCollection}!`);
            }

        });
    });

    // =========================
    // STUDY CARD BUTTONS
    // =========================
    // Memorization difficulty selection
document.querySelectorAll("[data-difficulty]").forEach(button => {
    button.addEventListener("click", () => {
        selectedDifficulty = button.dataset.difficulty;

        document.querySelectorAll("[data-difficulty]").forEach(option => {
            option.classList.remove("active");
        });

        button.classList.add("active");

        const currentPassage = availablePassages[currentPassageIndex];

        if (currentPassage) {
            generateMemorizationChallenge(currentPassage);
        }
    });
});
   
    // =========================
    // STUDY CARD BUTTONS
    // =========================

    previousScriptureButton.addEventListener("click", () => {
        if (availablePassages.length === 0) return;

        currentPassageIndex--;

        if (currentPassageIndex < 0) {
            currentPassageIndex = availablePassages.length - 1;
        }

        displayScripture(availablePassages[currentPassageIndex]);
        generateMemorizationChallenge(availablePassages[currentPassageIndex]);
    });

    nextScriptureButton.addEventListener("click", () => {
    if (availablePassages.length === 0) return;

    currentPassageIndex++;

    if (currentPassageIndex >= availablePassages.length) {
        currentPassageIndex = 0;
    }

    displayScripture(availablePassages[currentPassageIndex]);
    generateMemorizationChallenge(availablePassages[currentPassageIndex]);
});

    backToStudyMenuButton.addEventListener("click", () => {
        showScreen(studyMenu);
    });

    markStudiedButton.addEventListener("click", () => {
    const currentPassage = availablePassages[currentPassageIndex];

    if (!currentPassage) return;

    let studiedScriptures = JSON.parse(
        localStorage.getItem("studiedScriptures")
    ) || [];

    if (!studiedScriptures.includes(currentPassage.id)) {
        studiedScriptures.push(currentPassage.id);
    }

    localStorage.setItem(
        "studiedScriptures",
        JSON.stringify(studiedScriptures)
    );

    alert("Scripture marked as studied!");
});

    randomScriptureButton.addEventListener("click", () => {
    if (availablePassages.length <= 1) return;

    let randomIndex;

    do {
        randomIndex = Math.floor(Math.random() * availablePassages.length);
    } while (randomIndex === currentPassageIndex);

    currentPassageIndex = randomIndex;

    displayScripture(availablePassages[currentPassageIndex]);
    generateMemorizationChallenge(availablePassages[currentPassageIndex]);
});

// Quiz navigation
nextQuizQuestionButton.addEventListener("click", () => {
    if (currentQuizIndex < quizQuestions.length - 1) {
        currentQuizIndex++;
        displayQuizQuestion();
    } else {
        quizQuestion.textContent = "Quiz complete!";
        quizOptions.innerHTML = "";
        quizCounter.textContent = `${quizQuestions.length} questions finished`;
        quizFeedback.textContent =
            `You scored ${quizScore} out of ${quizQuestions.length}!`;
    }
});

backFromQuizButton.addEventListener("click", () => {
    showScreen(studyMenu);
});s

    // =========================
    // INITIALIZE
    // =========================
// Check memorization answer
checkAnswerButton.addEventListener("click", () => {
    const currentPassage = availablePassages[currentPassageIndex];

    if (!currentPassage) return;

    const scripture = currentPassage.fullText || currentPassage.keyPhrase;
    const words = scripture.split(/(\s+)/);
    const userAnswers = memorizationAnswer.value.trim().split(/\s+/);

    let correct = 0;
    let total = hiddenWords.length;

    hiddenWords.forEach((wordIndex, answerIndex) => {
        const userWord = userAnswers[answerIndex] || "";
        const correctWord = words[wordIndex];

        const cleanUserWord = userWord.replace(/[.,!?;:'"]/g, "").toLowerCase();
        const cleanCorrectWord = correctWord.replace(/[.,!?;:'"]/g, "").toLowerCase();

        if (cleanUserWord === cleanCorrectWord) {
            correct++;
        }
    });

    if (correct === total) {
        memorizationFeedback.textContent = "Perfect! You got every missing word correct!";
    } else {
        memorizationFeedback.textContent =
            `You got ${correct} out of ${total} missing words correct. Try again!`;
    }
});

// Show the complete scripture answer
showAnswerButton.addEventListener("click", () => {
    const currentPassage = availablePassages[currentPassageIndex];

    if (!currentPassage) return;

    memorizationChallenge.textContent =
        currentPassage.fullText || currentPassage.keyPhrase;

    memorizationFeedback.textContent =
        "Here's the complete scripture!";
});

// Give a memorization hint
getHintButton.addEventListener("click", () => {
    const currentPassage = availablePassages[currentPassageIndex];

    if (!currentPassage) return;

    const scripture = currentPassage.fullText || currentPassage.keyPhrase;
    const words = scripture.split(/(\s+)/);

    if (hiddenWords.length === 0) {
        memorizationFeedback.textContent = "Choose a difficulty first!";
        return;
    }

    const remainingHints = hiddenWords.filter(index =>
        !shownHints.includes(index)
    );

    if (remainingHints.length === 0) {
        memorizationFeedback.textContent = "You've received all the hints!";
        return;
    }


    const randomPosition = Math.floor(Math.random() * remainingHints.length);
    const randomHiddenIndex = remainingHints[randomPosition];

    shownHints.push(randomHiddenIndex);

    memorizationFeedback.textContent =
        `Hint: Missing word ${hiddenWords.indexOf(randomHiddenIndex) + 1} starts with "${words[randomHiddenIndex][0]}".`;
});
// Hide or show the original scripture
toggleScriptureButton.addEventListener("click", () => {
    scriptureText.hidden = !scriptureText.hidden;

    toggleScriptureButton.textContent = scriptureText.hidden
        ? "Show Scripture"
        : "Hide Scripture";
});
    showScreen(mainMenu);

});
