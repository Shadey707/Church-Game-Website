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

    // Memorization elements
    const memorizationInstructions = document.getElementById("memorization-instructions");
    const memorizationChallenge = document.getElementById("memorization-challenge");
    const memorizationAnswer = document.getElementById("memorization-answer");
    const memorizationFeedback = document.getElementById("memorization-feedback");

    const checkAnswerButton = document.getElementById("check-answer");
    const getHintButton = document.getElementById("get-hint");
    const showAnswerButton = document.getElementById("show-answer");

    // Quiz elements
    const reviewScreen = document.getElementById("review-screen");
    const quizScreen = document.getElementById("quiz-screen");
    const quizCounter = document.getElementById("quiz-counter");
    const quizQuestion = document.getElementById("quiz-question");
    const quizOptions = document.getElementById("quiz-options");
    const quizFeedback = document.getElementById("quiz-feedback");
    const nextQuizQuestionButton = document.getElementById("next-quiz-question");
    const backFromQuizButton = document.getElementById("back-from-quiz");

    // Match elements
    const matchScreen = document.getElementById("match-screen");
    const matchPhrases = document.getElementById("match-phrases");
    const matchReferences = document.getElementById("match-references");
    const matchFeedback = document.getElementById("match-feedback");
    const backFromMatchButton = document.getElementById("back-from-match");

    // Apply It elements
    const applyScreen = document.getElementById("apply-screen");
    const applyReference = document.getElementById("apply-reference");
    const applyScripture = document.getElementById("apply-scripture");
    const applyScenario = document.getElementById("apply-scenario");
    const applyQuestion = document.getElementById("apply-question");
    const showApplicationButton = document.getElementById("show-application");
    const applyFeedback = document.getElementById("apply-feedback");
    const nextApplicationButton = document.getElementById("next-application");
    const backFromApplyButton = document.getElementById("back-from-apply");

    // Review elements
    const reviewTypes = document.getElementById("review-types");
    const reviewCounter = document.getElementById("review-counter");
    const reviewQuestion = document.getElementById("review-question");
    const reviewContent = document.getElementById("review-content");
    const reviewFeedback = document.getElementById("review-feedback");
    const nextReviewQuestionButton = document.getElementById("next-review-question");
    const backFromReviewButton = document.getElementById("back-from-review");

    // Mastery Test elements
    const masteryScreen = document.getElementById("mastery-screen");
    const masteryQuiz = document.getElementById("mastery-quiz");
    const masteryCounter = document.getElementById("mastery-counter");
    const masteryQuestion = document.getElementById("mastery-question");
    const masteryOptions = document.getElementById("mastery-options");
    const masteryFeedback = document.getElementById("mastery-feedback");
    const nextMasteryQuestionButton = document.getElementById("next-mastery-question");
    const masteryResults = document.getElementById("mastery-results");
    const masteryScore = document.getElementById("mastery-score");
    const retakeMasteryTestButton = document.getElementById("retake-mastery-test");
    const backFromMasteryButton = document.getElementById("back-from-mastery");


    // =========================
    // SCRIPTURE DATA
    // =========================

    const scripturePassages = [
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
            fullText: "3 Thou shalt have no other gods before me.\n\n4 Thou shalt not make unto thee any graven image, or any likeness of any thing that is in heaven above, or that is in the earth beneath, or that is in the water under the earth:\n\n5 Thou shalt not bow down thyself to them, nor serve them: for I the Lord thy God am a jealous God, visiting the iniquity of the fathers upon the children unto the third and fourth generation of them that hate me;\n\n6 And shewing mercy unto thousands of them that love me, and keep my commandments.\n\n7 Thou shalt not take the name of the Lord thy God in vain; for the Lord will not hold him guiltless that taketh his name in vain.\n\n8 Remember the sabbath day, to keep it holy.\n\n9 Six days shalt thou labour, and do all thy work:\n\n10 But the seventh day is the sabbath of the Lord thy God: in it thou shalt not do any work, thou, nor thy son, nor thy daughter, thy manservant, nor thy maidservant, thy cattle, nor thy stranger that is within thy gates:\n\n11 For in six days the Lord made heaven and earth, the sea, and all that in them is, and rested the seventh day: wherefore the Lord blessed the sabbath day, and hallowed it.\n\n12 Honour thy father and thy mother: that thy days may be long upon the land which the Lord thy God giveth thee.\n\n13 Thou shalt not kill.\n\n14 Thou shalt not commit adultery.\n\n15 Thou shalt not steal.\n\n16 Thou shalt not bear false witness against thy neighbour.\n\n17 Thou shalt not covet thy neighbour’s house, thou shalt not covet thy neighbour’s wife, nor his manservant, nor his maidservant, nor his ox, nor his ass, nor any thing that is thy neighbour’s.",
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


    // =========================
    // OFFICIAL OLD TESTAMENT KEY PHRASES
    // =========================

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

    scripturePassages.forEach(passage => {
        if (
            passage.collection === "Old Testament" &&
            officialOldTestamentKeyPhrases[passage.id]
        ) {
            passage.keyPhrase = officialOldTestamentKeyPhrases[passage.id];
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

    scripturePassages.forEach(passage => {
        if (officialOldTestamentFullTexts[passage.id]) {
            passage.fullText = officialOldTestamentFullTexts[passage.id];
        }
    });


    // =========================
    // COLLECTIONS AND STATE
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

    let quizQuestions = [];
    let currentQuizIndex = 0;
    let quizScore = 0;
    let quizAnswered = false;

    let matchPairs = [];
    let selectedPhrase = null;
    let selectedReference = null;
    let matchedPairs = 0;
    let remainingMatchPairs = [];
    let totalMatchedPairs = 0;

    let currentApplicationIndex = 0;

    // Mastery Test state
    let masteryQuestions = [];
    let currentMasteryIndex = 0;
    let masteryTestScore = 0;
    let masteryAnswered = false;

    // Review state
    let currentReviewType = "identify";
    let currentReviewIndex = 0;
    let currentReviewPassage = null;


    // =========================
    // DISPLAY SCRIPTURE
    // =========================

    function displayScripture(passage) {
        scriptureReference.textContent = passage.reference;

        const studiedScriptures =
            JSON.parse(localStorage.getItem("studiedScriptures")) || [];

        markStudiedButton.textContent = studiedScriptures.includes(passage.id)
            ? "✓ Already Studied"
            : "Mark as Studied";

        const scripture = passage.fullText || passage.keyPhrase;

        scriptureText.innerHTML = scripture
            .split(/\n+/)
            .map(verse => verse.trim())
            .filter(verse => verse.length > 0)
            .join("<br><br>");

        doctrinalTopic.textContent = passage.doctrinalTopic || "Doctrinal Topic";
        scriptureExplanation.textContent =
            passage.explanation || "Explanation coming soon.";

        keyWords.textContent =
            passage.keyWords && passage.keyWords.length > 0
                ? passage.keyWords.join(", ")
                : "Key words coming soon.";

        scriptureApplication.textContent =
            passage.application || "Application coming soon.";

        reflectionQuestion.textContent =
            passage.reflectionQuestion || "Reflection question coming soon.";

        scriptureCounter.textContent =
            `${currentPassageIndex + 1} of ${availablePassages.length}`;

        scriptureProgressBar.style.width =
            `${((currentPassageIndex + 1) / availablePassages.length) * 100}%`;
    }


    // =========================
    // MEMORIZATION
    // =========================

    function generateMemorizationChallenge(passage) {
        const scripture = passage.fullText || passage.keyPhrase;
        const words = scripture.split(/(\s+)/);

        hiddenWords = [];
        shownHints = [];

        let hiddenCount;
        const hideableWords = [];

        words.forEach((word, index) => {
            if (word.trim() !== "" && !/^\d+$/.test(word.trim())) {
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

        const shuffledWords = [...hideableWords].sort(() => Math.random() - 0.5);

        // Keep missing words in scripture order for answer checking
        hiddenWords = shuffledWords
            .slice(0, hiddenCount)
            .sort((a, b) => a - b);

        const challengeWords = words.map((word, index) => {
            return hiddenWords.includes(index) ? "______" : word;
        });

        memorizationChallenge.textContent = challengeWords.join("");
        memorizationAnswer.value = "";
        memorizationFeedback.textContent = "";

        memorizationInstructions.textContent =
            `Difficulty: ${selectedDifficulty.charAt(0).toUpperCase() + selectedDifficulty.slice(1)}. Fill in the missing words in order.`;
    }


    // =========================
    // QUIZ
    // =========================

    function generateQuizQuestions() {
        quizQuestions = availablePassages.map(passage => {
            const wrongAnswers = availablePassages
                .filter(other => other.id !== passage.id)
                .sort(() => Math.random() - 0.5)
                .slice(0, 3)
                .map(other => other.reference);

            const options = [passage.reference, ...wrongAnswers]
                .sort(() => Math.random() - 0.5);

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


    // =========================
    // MATCH IT
    // =========================

    function generateMatchPairs() {
        totalMatchedPairs = 0;

        remainingMatchPairs = availablePassages.map(passage => ({
            phrase: passage.keyPhrase,
            reference: passage.reference
        }));

        remainingMatchPairs.sort(() => Math.random() - 0.5);

        loadNextMatchBatch();
    }

    function loadNextMatchBatch() {
        matchPairs = remainingMatchPairs.splice(0, 5);

        matchedPairs = 0;
        selectedPhrase = null;
        selectedReference = null;

        displayMatchGame();
    }

    function displayMatchGame() {
        matchPhrases.innerHTML = "";
        matchReferences.innerHTML = "";
        matchFeedback.textContent = "";

        const shuffledPhrases = [...matchPairs].sort(() => Math.random() - 0.5);
        const shuffledReferences = [...matchPairs].sort(() => Math.random() - 0.5);

        shuffledPhrases.forEach(pair => {
            const button = document.createElement("button");
            button.textContent = pair.phrase;
            button.dataset.reference = pair.reference;

            button.addEventListener("click", () => {
                if (button.disabled) return;

                selectedPhrase = button.dataset.reference;

                matchPhrases.querySelectorAll("button").forEach(phraseButton => {
                    phraseButton.classList.remove("selected");
                });

                button.classList.add("selected");
                matchFeedback.textContent =
                    "Now choose the matching scripture reference.";

                checkMatch();
            });

            matchPhrases.appendChild(button);
        });

        shuffledReferences.forEach(pair => {
            const button = document.createElement("button");
            button.textContent = pair.reference;
            button.dataset.reference = pair.reference;

            button.addEventListener("click", () => {
                if (button.disabled) return;

                selectedReference = button.dataset.reference;

                matchReferences.querySelectorAll("button").forEach(referenceButton => {
                    referenceButton.classList.remove("selected");
                });

                button.classList.add("selected");

                checkMatch();
            });

            matchReferences.appendChild(button);
        });
    }

    function checkMatch() {
        if (selectedPhrase === null || selectedReference === null) return;

        if (selectedPhrase === selectedReference) {
            matchedPairs++;
            totalMatchedPairs++;

            matchFeedback.textContent = "Correct! Nice work!";

            matchPhrases.querySelectorAll("button").forEach(button => {
                if (button.dataset.reference === selectedPhrase) {
                    button.disabled = true;
                    button.classList.remove("selected");
                }
            });

            matchReferences.querySelectorAll("button").forEach(button => {
                if (button.dataset.reference === selectedReference) {
                    button.disabled = true;
                    button.classList.remove("selected");
                }
            });

            if (matchedPairs === matchPairs.length) {
                if (remainingMatchPairs.length > 0) {
                    matchFeedback.textContent =
                        "Amazing! Loading the next 5 scriptures...";

                    setTimeout(() => {
                        loadNextMatchBatch();
                    }, 1200);
                } else {
                    matchFeedback.textContent =
                        `You matched all ${totalMatchedPairs} scriptures! Great job!`;
                }
            }

        } else {
            matchFeedback.textContent = "Not quite! Try again.";

            matchPhrases.querySelectorAll("button").forEach(button => {
                button.classList.remove("selected");
            });

            matchReferences.querySelectorAll("button").forEach(button => {
                button.classList.remove("selected");
            });
        }

        selectedPhrase = null;
        selectedReference = null;
    }


    // =========================
    // APPLY IT
    // =========================

    function displayApplication() {
        const passage = availablePassages[currentApplicationIndex];

        if (!passage) return;

        applyReference.textContent = passage.reference;
        applyScripture.textContent = passage.fullText || passage.keyPhrase;

        // Keep the suggested application hidden until the button is clicked
        applyScenario.textContent = "";
        applyFeedback.textContent = "";
        applyQuestion.textContent = passage.reflectionQuestion || "";
    }


    // =========================
    // PROGRESS
    // =========================

    function displayProgress() {
        const studiedScriptures =
            JSON.parse(localStorage.getItem("studiedScriptures")) || [];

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
        quizScreen,
        matchScreen,
        applyScreen,
        reviewScreen,
        masteryScreen
    ];

    function showScreen(screen) {
        screens.forEach(currentScreen => {
            currentScreen.hidden = true;
        });

        screen.hidden = false;
    }


    // =========================
    // IMPROVED SCRIPTURE APPLICATIONS
    // =========================

    const improvedApplications = {
        "moses-1-39": "Think about one person in your life who may need help feeling God's love. This week, find a way to encourage them, serve them, or help them take one step closer to Jesus Christ.",

        "moses-7-18": "Choose someone who might feel left out or disconnected. Invite them to join you, listen to them, or do something that helps them feel included and valued.",

        "abraham-2-9-11": "Think of someone who may not know much about the gospel. Look for a natural opportunity to share something you believe, invite them to church, or show Christlike love through your example.",

        "abraham-3-22-23": "When you feel discouraged or unsure of your worth, remember that Heavenly Father knew you before you were born. Take a moment to pray and ask how you can use your gifts and abilities to do His work.",

        "genesis-1-26-27": "Choose one person you sometimes struggle to understand or appreciate. Make a conscious effort to treat them with greater kindness and respect, remembering that they are a child of God.",

        "genesis-2-24": "Think about an important relationship in your life. Identify one way you can build greater trust and unity through listening, keeping a commitment, or showing support.",

        "genesis-39-9": "Identify a situation where you might be tempted to lower your standards. Decide ahead of time what you will do to make the right choice, and remember your commitment to God when that moment comes.",

        "exodus-20-3-17": "Choose one of the Ten Commandments to focus on this week. Identify a specific situation where you can live that commandment more faithfully, and make a plan to follow through.",

        "joshua-24-15": "Look at how you spend your time and what receives your attention. Choose one specific way to put the Lord first each day, such as beginning with prayer, studying your scriptures, or making a choice that reflects your beliefs.",

        "psalm-24-3-4": "Think about an area of your life where your actions or intentions could be more Christlike. Make one change that will help you become more honest, pure, or worthy of the Spirit.",

        "proverbs-3-5-6": "Think of a decision or problem that has been weighing on you. Pray about it, seek guidance from the scriptures, and take one step forward while trusting that the Lord can guide you.",

        "isaiah-1-18": "If you are carrying guilt or regret from a mistake, take one step toward repentance. Talk to Heavenly Father honestly, make things right where you can, and trust in the Savior's power to help you change.",

        "isaiah-5-20": "Think about a message, trend, or opinion you encounter regularly. Compare it with the teachings of Jesus Christ and decide whether it is helping you choose what is right.",

        "isaiah-29-13-14": "Set aside time to learn more about the Restoration. Study an account of Joseph Smith's First Vision or read from the Book of Mormon, and write down one thing that strengthens your testimony.",

        "isaiah-53-3-5": "When you or someone you love is struggling, remember that Jesus Christ understands grief and pain. Turn to Him in prayer, and consider how you can offer comfort to someone who is hurting.",

        "isaiah-58-6-7": "Look for someone carrying a difficult burden. Instead of only wishing them well, find one practical way to help, such as sharing a meal, offering your time, or helping with a task.",

        "isaiah-58-13-14": "Before Sunday arrives, choose something meaningful that will help you focus on the Savior. Make time for worship, family, rest, or service, and set aside something that distracts you from the purpose of the Sabbath.",

        "jeremiah-1-4-5": "When you feel inadequate or uncertain about your purpose, remember that Heavenly Father knows you personally. Pray about the responsibilities you have right now and choose one way to fulfill them faithfully.",

        "ezekiel-3-16-17": "Think about a piece of prophetic counsel you have heard recently. Instead of simply listening, choose one specific action you can take to follow that counsel in your daily life.",

        "ezekiel-37-15-17": "Study a passage from the Bible and a related passage from the Book of Mormon. Notice how both books teach about Jesus Christ, and consider how studying them together strengthens your faith.",

        "daniel-2-44-45": "Find one way to contribute to the Lord's work where you are right now. You could serve someone in your ward, share your testimony, fulfill a calling, or help someone feel welcome at church.",

        "amos-3-7": "Choose a recent teaching from general conference or another message from a living prophet. Study it more carefully and identify one thing you can put into practice this week.",

        "malachi-3-8-10": "Think about how you currently approach tithing. Make a plan to pay an honest tithe consistently, and take time to notice how trusting the Lord with your resources affects your priorities.",

        "malachi-4-5-6": "Think of a family member or ancestor you would like to feel more connected to. Reach out to a relative, learn a family story, or spend time discovering something about your family history."
    };

    scripturePassages.forEach(passage => {
        if (improvedApplications[passage.id]) {
            passage.application = improvedApplications[passage.id];
        }
    });


    // =========================
    // COLLECTIONS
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

            availablePassages = scripturePassages.filter(passage =>
                selectedCollection === "All Collections" ||
                passage.collection === selectedCollection
            );

            if (availablePassages.length === 0) {
                alert("There are no scripture passages in this collection yet!");
                return;
            }

            if (mode === "memorize") {
                currentPassageIndex = 0;
                displayScripture(availablePassages[currentPassageIndex]);
                generateMemorizationChallenge(availablePassages[currentPassageIndex]);
                showScreen(studyCardScreen);

            } else if (mode === "quiz") {
                generateQuizQuestions();
                displayQuizQuestion();
                showScreen(quizScreen);

            } else if (mode === "match") {
                generateMatchPairs();
                showScreen(matchScreen);

            } else if (mode === "apply") {
                currentApplicationIndex = 0;
                displayApplication();
                showScreen(applyScreen);

            } else if (mode === "review") {
                showScreen(reviewScreen);
                startReview();

            } else if (mode === "mastery") {
                showScreen(masteryScreen);
                startMasteryTest();

            } else {
                alert(`You selected ${mode} for ${selectedCollection}!`);
            }
        });
    });


    // =========================
    // MEMORIZATION DIFFICULTY
    // =========================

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

        let studiedScriptures =
            JSON.parse(localStorage.getItem("studiedScriptures")) || [];

        if (!studiedScriptures.includes(currentPassage.id)) {
            studiedScriptures.push(currentPassage.id);
        }

        localStorage.setItem(
            "studiedScriptures",
            JSON.stringify(studiedScriptures)
        );

        markStudiedButton.textContent = "✓ Already Studied";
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


    // =========================
    // QUIZ NAVIGATION
    // =========================

    nextQuizQuestionButton.addEventListener("click", () => {
        if (currentQuizIndex < quizQuestions.length - 1) {
            currentQuizIndex++;
            displayQuizQuestion();
        } else {
            quizQuestion.textContent = "Quiz complete!";
            quizOptions.innerHTML = "";
            quizCounter.textContent =
                `${quizQuestions.length} questions finished`;

            quizFeedback.textContent =
                `You scored ${quizScore} out of ${quizQuestions.length}!`;
        }
    });

    backFromQuizButton.addEventListener("click", () => {
        showScreen(studyMenu);
    });


    // =========================
    // MATCH NAVIGATION
    // =========================

    backFromMatchButton.addEventListener("click", () => {
        showScreen(studyMenu);
    });


    // =========================
    // APPLY IT BUTTONS
    // =========================

    showApplicationButton.addEventListener("click", () => {
        const passage = availablePassages[currentApplicationIndex];

        if (!passage) return;

        applyFeedback.textContent = passage.application ||
            "No suggested application is available yet.";
    });

    nextApplicationButton.addEventListener("click", () => {
        currentApplicationIndex++;

        if (currentApplicationIndex >= availablePassages.length) {
            currentApplicationIndex = 0;
        }

        displayApplication();
    });

    backFromApplyButton.addEventListener("click", () => {
        showScreen(studyMenu);
    });


    // =========================
    // MEMORIZATION ANSWER BUTTONS
    // =========================

    checkAnswerButton.addEventListener("click", () => {
        const currentPassage = availablePassages[currentPassageIndex];

        if (!currentPassage) return;

        const scripture = currentPassage.fullText || currentPassage.keyPhrase;
        const words = scripture.split(/(\s+)/);
        const userAnswers = memorizationAnswer.value.trim().split(/\s+/);

        let correct = 0;
        const total = hiddenWords.length;

        hiddenWords.forEach((wordIndex, answerIndex) => {
            const userWord = userAnswers[answerIndex] || "";
            const correctWord = words[wordIndex];

            const cleanUserWord = userWord
                .replace(/[.,!?;:'"]/g, "")
                .toLowerCase();

            const cleanCorrectWord = correctWord
                .replace(/[.,!?;:'"]/g, "")
                .toLowerCase();

            if (cleanUserWord === cleanCorrectWord) {
                correct++;
            }
        });

        if (correct === total) {
            memorizationFeedback.textContent =
                "Perfect! You got every missing word correct!";
        } else {
            memorizationFeedback.textContent =
                `You got ${correct} out of ${total} missing words correct. Try again!`;
        }
    });

    showAnswerButton.addEventListener("click", () => {
        const currentPassage = availablePassages[currentPassageIndex];

        if (!currentPassage) return;

        memorizationChallenge.textContent =
            currentPassage.fullText || currentPassage.keyPhrase;

        memorizationFeedback.textContent =
            "Here's the complete scripture!";
    });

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
            memorizationFeedback.textContent =
                "You've received all the hints!";
            return;
        }

        const randomPosition = Math.floor(Math.random() * remainingHints.length);
        const randomHiddenIndex = remainingHints[randomPosition];

        shownHints.push(randomHiddenIndex);

        memorizationFeedback.textContent =
            `Hint: Missing word ${hiddenWords.indexOf(randomHiddenIndex) + 1} starts with "${words[randomHiddenIndex][0]}".`;
    });


    // =========================
    // TOGGLE SCRIPTURE
    // =========================

    toggleScriptureButton.addEventListener("click", () => {
        scriptureText.hidden = !scriptureText.hidden;

        toggleScriptureButton.textContent = scriptureText.hidden
            ? "Show Scripture"
            : "Hide Scripture";
    });


    // =========================
    // REVIEW
    // =========================

    function startReview() {
        currentReviewIndex = 0;
        displayReviewQuestion();
    }

    reviewTypes.querySelectorAll("button").forEach(button => {
        button.addEventListener("click", () => {
            currentReviewType = button.dataset.reviewType;
            currentReviewIndex = 0;
            displayReviewQuestion();
        });
    });

    backFromReviewButton.addEventListener("click", () => {
        showScreen(studyMenu);
    });

    nextReviewQuestionButton.addEventListener("click", () => {
        currentReviewIndex++;
        displayReviewQuestion();
    });

    function displayReviewQuestion() {
        reviewFeedback.textContent = "";
        reviewContent.innerHTML = "";

        currentReviewPassage = getRandomReviewPassage();

        if (!currentReviewPassage) return;

        reviewCounter.textContent =
            `Question ${currentReviewIndex + 1}`;

        if (currentReviewType === "identify") {
            reviewQuestion.textContent =
                "Which scripture contains this key phrase?";

            const phrase = document.createElement("p");
            phrase.textContent = `"${currentReviewPassage.keyPhrase}"`;
            reviewContent.appendChild(phrase);

            let choices = [currentReviewPassage];

            const otherPassages = availablePassages.filter(
                passage => passage !== currentReviewPassage
            );

            otherPassages.sort(() => Math.random() - 0.5);

            choices.push(...otherPassages.slice(0, 3));
            choices.sort(() => Math.random() - 0.5);

            choices.forEach(passage => {
                const button = document.createElement("button");
                button.textContent = passage.reference;

                button.addEventListener("click", () => {
                    if (button.disabled) return;

                    if (passage === currentReviewPassage) {
                        reviewFeedback.textContent = "Correct! Great job!";
                    } else {
                        reviewFeedback.textContent =
                            `Not quite! The correct answer is ${currentReviewPassage.reference}.`;
                    }

                    reviewContent.querySelectorAll("button").forEach(choice => {
                        choice.disabled = true;
                    });
                });

                reviewContent.appendChild(button);
            });

        } else if (currentReviewType === "complete") {
            const passagesWithText = availablePassages.filter(
                passage => passage.fullText && passage.fullText.trim() !== ""
            );

            if (passagesWithText.length === 0) {
                reviewQuestion.textContent =
                    "No scripture text is available yet.";
                return;
            }

            currentReviewPassage = passagesWithText[
                Math.floor(Math.random() * passagesWithText.length)
            ];

            reviewQuestion.textContent = "Fill in the missing words!";

            const words = currentReviewPassage.fullText.split(" ");
            const missingIndex = Math.floor(words.length / 2);
            const missingWord = words[missingIndex].replace(/[.,!?;:]/g, "");

            words[missingIndex] = "________";

            const scripture = document.createElement("p");
            scripture.textContent = words.join(" ");
            reviewContent.appendChild(scripture);

            const answerInput = document.createElement("input");
            answerInput.type = "text";
            answerInput.placeholder = "Type the missing word...";
            reviewContent.appendChild(answerInput);

            const checkButton = document.createElement("button");
            checkButton.textContent = "Check Answer";
            reviewContent.appendChild(checkButton);

            checkButton.addEventListener("click", () => {
                if (
                    answerInput.value.trim().toLowerCase() ===
                    missingWord.toLowerCase()
                ) {
                    reviewFeedback.textContent = "Correct! Great job!";
                } else {
                    reviewFeedback.textContent =
                        `Not quite! The missing word was "${missingWord}".`;
                }
            });

        } else if (currentReviewType === "meaning") {
            reviewQuestion.textContent =
                "What does this scripture teach?";

            const scriptureReferenceElement = document.createElement("h3");
            scriptureReferenceElement.textContent =
                currentReviewPassage.reference;

            reviewContent.appendChild(scriptureReferenceElement);

            if (currentReviewPassage.fullText) {
                const scriptureTextElement = document.createElement("p");
                scriptureTextElement.textContent =
                    currentReviewPassage.fullText;

                reviewContent.appendChild(scriptureTextElement);
            }

            const correctAnswer = currentReviewPassage.explanation;

            const passageAnswers = availablePassages
                .filter(passage =>
                    passage !== currentReviewPassage &&
                    passage.doctrinalTopic === currentReviewPassage.doctrinalTopic &&
                    passage.explanation
                )
                .map(passage => passage.explanation);

            const bankAnswers =
                reviewAnswerBank[currentReviewPassage.doctrinalTopic] || [];

            const otherAnswers = [...new Set([
                ...passageAnswers,
                ...bankAnswers
            ])].filter(answer => answer !== correctAnswer);

            otherAnswers.sort(() => Math.random() - 0.5);

            const choices = [correctAnswer, ...otherAnswers.slice(0, 3)];

            choices.sort(() => Math.random() - 0.5);

            choices.forEach(answer => {
                const button = document.createElement("button");
                button.textContent = answer;

                button.addEventListener("click", () => {
                    if (button.disabled) return;

                    if (answer === correctAnswer) {
                        reviewFeedback.textContent =
                            "Correct! You remembered the meaning!";
                    } else {
                        reviewFeedback.textContent =
                            `Not quite! ${correctAnswer}`;
                    }

                    reviewContent.querySelectorAll("button").forEach(choice => {
                        choice.disabled = true;
                    });
                });

                reviewContent.appendChild(button);
            });

        } else {
            reviewQuestion.textContent =
                "We're getting this activity ready!";
        }
    }


    // =========================
    // RELATED REVIEW ANSWERS
    // =========================

    const reviewAnswerBank = {
        "The Plan of Salvation": [
            "Heavenly Father created a plan that allows His children to receive eternal life through Jesus Christ.",
            "We lived with Heavenly Father before coming to earth, and our lives have a divine purpose.",
            "God wants His children to return to live with Him and become more like Him."
        ],

        "The Godhead": [
            "Heavenly Father, Jesus Christ, and the Holy Ghost are three separate beings who work together in perfect unity.",
            "Jesus Christ is the Son of God and the Savior of the world.",
            "The Holy Ghost helps us recognize truth and receive guidance from God."
        ],

        "Marriage and Family": [
            "Marriage and family relationships are part of Heavenly Father's plan.",
            "Husbands and wives should build unity through love, commitment, and faithfulness.",
            "Families can be strengthened through keeping covenants and following Jesus Christ."
        ],

        "Commandments": [
            "God gives commandments to help us show our love for Him and make righteous choices.",
            "Obeying the Lord helps us avoid temptation and remain spiritually clean.",
            "Keeping sacred commitments helps us draw closer to Heavenly Father."
        ],

        "Acquiring Spiritual Knowledge": [
            "We can receive spiritual guidance by seeking truth through prayer and the Holy Ghost.",
            "Faith in Jesus Christ helps us continue seeking answers when we do not understand everything.",
            "God can guide our decisions when we trust Him instead of relying only on ourselves."
        ],

        "The Atonement of Jesus Christ": [
            "Jesus Christ suffered for our sins so we can repent and receive forgiveness.",
            "The Savior understands our pain and can strengthen and comfort us through difficult experiences.",
            "Through Jesus Christ, we can overcome sin, death, and the effects of the Fall."
        ],

        "The Restoration": [
            "The Lord restored His gospel and priesthood authority in the latter days.",
            "The Book of Mormon and the Bible work together as witnesses of Jesus Christ.",
            "God's kingdom was restored and will continue to grow throughout the earth."
        ],

        "Prophets and Revelation": [
            "God calls prophets to teach His word, warn His people, and guide them.",
            "The Lord reveals His will through His chosen servants.",
            "Living prophets help us understand God's direction for His children."
        ],

        "Ordinances and Covenants": [
            "Sacred ordinances and covenants connect us with Heavenly Father and His promises.",
            "Temple work helps unite families across generations.",
            "The sealing power makes it possible for family relationships to continue beyond this life."
        ]
    };


    // =========================
    // MASTERY TEST
    // =========================

    function startMasteryTest() {
        masteryQuestions = [];
        currentMasteryIndex = 0;
        masteryTestScore = 0;
        masteryAnswered = false;

        const shuffledPassages = [...availablePassages]
            .sort(() => Math.random() - 0.5);

        // Use up to 10 different scriptures
        const testPassages = shuffledPassages.slice(0, 10);

        testPassages.forEach((passage, index) => {
            const questionType = index % 3;

            if (questionType === 0) {
                masteryQuestions.push(
                    createMasteryReferenceQuestion(passage)
                );
            } else if (questionType === 1) {
                masteryQuestions.push(
                    createMasteryPhraseQuestion(passage)
                );
            } else {
                masteryQuestions.push(
                    createMasteryMeaningQuestion(passage)
                );
            }
        });

        masteryQuiz.hidden = false;
        masteryResults.hidden = true;

        displayMasteryQuestion();
    }

    function createMasteryReferenceQuestion(passage) {
        const wrongAnswers = availablePassages
            .filter(other => other.id !== passage.id)
            .map(other => other.reference)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3);

        const options = [passage.reference, ...wrongAnswers]
            .sort(() => Math.random() - 0.5);

        return {
            question: `Which scripture contains this key phrase?\n\n"${passage.keyPhrase}"`,
            answer: passage.reference,
            options: options
        };
    }

    function createMasteryPhraseQuestion(passage) {
        const wrongAnswers = availablePassages
            .filter(other => other.id !== passage.id)
            .map(other => other.keyPhrase)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3);

        const options = [passage.keyPhrase, ...wrongAnswers]
            .sort(() => Math.random() - 0.5);

        return {
            question: `Which key phrase belongs to ${passage.reference}?`,
            answer: passage.keyPhrase,
            options: options
        };
    }

    function createMasteryMeaningQuestion(passage) {
        const correctAnswer = passage.explanation;

        const relatedAnswers = availablePassages
            .filter(other =>
                other.id !== passage.id &&
                other.doctrinalTopic === passage.doctrinalTopic &&
                other.explanation
            )
            .map(other => other.explanation);

        const answerBank = reviewAnswerBank[passage.doctrinalTopic] || [];

        const wrongAnswers = [...new Set([
            ...relatedAnswers,
            ...answerBank
        ])].filter(answer => answer !== correctAnswer);

        wrongAnswers.sort(() => Math.random() - 0.5);

        const options = [correctAnswer, ...wrongAnswers.slice(0, 3)]
            .sort(() => Math.random() - 0.5);

        return {
            question: `What does ${passage.reference} teach about ${passage.doctrinalTopic}?`,
            answer: correctAnswer,
            options: options
        };
    }

    function displayMasteryQuestion() {
        const question = masteryQuestions[currentMasteryIndex];

        if (!question) {
            finishMasteryTest();
            return;
        }

        masteryAnswered = false;

        masteryQuiz.hidden = false;
        masteryResults.hidden = true;

        masteryCounter.textContent =
            `Question ${currentMasteryIndex + 1} of ${masteryQuestions.length}`;

        masteryQuestion.textContent = question.question;
        masteryOptions.innerHTML = "";
        masteryFeedback.textContent = "";

        nextMasteryQuestionButton.disabled = true;

        nextMasteryQuestionButton.textContent =
            currentMasteryIndex === masteryQuestions.length - 1
                ? "See Results"
                : "Next Question";

        question.options.forEach(option => {
            const button = document.createElement("button");
            button.textContent = option;

            button.addEventListener("click", () => {
                if (masteryAnswered) return;

                masteryAnswered = true;

                if (option === question.answer) {
                    masteryTestScore++;
                    masteryFeedback.textContent = "Correct! Great job!";
                    button.classList.add("correct");
                } else {
                    masteryFeedback.textContent =
                        `Not quite! The correct answer is: ${question.answer}`;

                    button.classList.add("incorrect");
                }

                masteryOptions.querySelectorAll("button").forEach(answerButton => {
                    answerButton.disabled = true;

                    if (answerButton.textContent === question.answer) {
                        answerButton.classList.add("correct");
                    }
                });

                nextMasteryQuestionButton.disabled = false;
            });

            masteryOptions.appendChild(button);
        });
    }

    function finishMasteryTest() {
        masteryQuiz.hidden = true;
        masteryResults.hidden = false;

        const total = masteryQuestions.length;

        const percentage = total === 0
            ? 0
            : Math.round((masteryTestScore / total) * 100);

        masteryScore.textContent =
            `You scored ${masteryTestScore} out of ${total} (${percentage}%)!`;

        if (percentage === 100) {
            masteryScore.textContent += " Perfect score! Amazing work!";
        } else if (percentage >= 80) {
            masteryScore.textContent += " Excellent job!";
        } else if (percentage >= 60) {
            masteryScore.textContent += " You're making great progress!";
        } else {
            masteryScore.textContent += " Keep studying. You'll get there!";
        }
    }

    // Mastery Test buttons
    nextMasteryQuestionButton.addEventListener("click", () => {
        if (!masteryAnswered) return;

        currentMasteryIndex++;

        if (currentMasteryIndex >= masteryQuestions.length) {
            finishMasteryTest();
        } else {
            displayMasteryQuestion();
        }
    });

    retakeMasteryTestButton.addEventListener("click", () => {
        startMasteryTest();
    });

    backFromMasteryButton.addEventListener("click", () => {
        showScreen(studyMenu);
    });


    // =========================
    // RANDOM REVIEW PASSAGE
    // =========================

    function getRandomReviewPassage() {
        if (availablePassages.length === 0) return null;

        return availablePassages[
            Math.floor(Math.random() * availablePassages.length)
        ];
    }


    // =========================
    // INITIALIZE
    // =========================

    showScreen(mainMenu);

});
