export interface BlogPost {
  id: number
  slug: string
  title: {
    en: string
    fr: string
    ar: string
  }
  excerpt: {
    en: string
    fr: string
    ar: string
  }
  seoTitle?: string
  metaDescription?: string
  content: {
    en: string
    fr: string
    ar: string
  }
  category: string
  date: string
  dateModified?: string
  image: string
  imageAlt: string
  readTime: string
  tags: string[]
}

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: "art-making-perfect-chebakia",
    title: {
      en: "The Art of Making Perfect Chebakia",
      fr: "Chebakia marocaine : préparation et tradition",
      ar: "فن صنع الشباكية المثالية",
    },
    excerpt: {
      en: "Learn the traditional techniques passed down through generations to create these honey-soaked delicacies.",
      fr: "Repères sur la chebakia marocaine : sa forme, les ingrédients souvent associés et les grandes étapes de préparation, avec des variantes selon les recettes.",
      ar: "تعلم التقنيات التقليدية المتوارثة عبر الأجيال لصنع هذه الحلويات المغموسة بالعسل.",
    },
    seoTitle: "Chebakia marocaine : préparation et tradition | Les Jumeaux",
    metaDescription: "Comprendre la chebakia marocaine : pliage, cuisson, ingrédients souvent associés et place au Ramadan. Les recettes varient selon les régions et les familles.",
    content: {
      en: `
        <h2>The History of Chebakia</h2>
        <p>Chebakia, also known as "griwech" in some regions of Morocco, is one of the most beloved traditional pastries in Moroccan cuisine. These intricate, flower-shaped treats have been gracing Moroccan tables for centuries, particularly during the holy month of Ramadan.</p>
        
        <h2>Essential Ingredients</h2>
        <p>The magic of chebakia lies in its simple yet perfectly balanced ingredients:</p>
        <ul>
          <li>High-quality flour</li>
          <li>Fresh eggs</li>
          <li>Orange blossom water</li>
          <li>Saffron threads</li>
          <li>Pure honey</li>
          <li>Sesame seeds</li>
        </ul>
        
        <h2>The Traditional Method</h2>
        <p>Creating perfect chebakia requires patience and skill. The dough must be rolled paper-thin, then carefully shaped into the characteristic flower pattern. Each piece is then deep-fried until golden and immediately dipped in warm honey infused with orange blossom water.</p>
        
        <h2>Tips for Success</h2>
        <p>The key to perfect chebakia is maintaining the right oil temperature and working quickly with the honey coating. The pastries should be crispy on the outside while maintaining a delicate texture within.</p>
      `,
      fr: `
        <p>La chebakia marocaine est une pâtisserie façonnée, frite puis généralement enrobée de miel et parsemée de sésame. Elle est particulièrement associée au mois de Ramadan, où elle peut être servie avec la harira ou le thé. Les recettes et les gestes varient selon les familles et les régions : il n’existe pas une seule version à présenter comme universelle.</p>

        <h2>Qu’est-ce que la chebakia ?</h2>
        <p>On reconnaît souvent la chebakia à ses bandes de pâte pliées et entrelacées avant cuisson. La forme obtenue retient l’enrobage et donne à la pièce son relief. La présentation varie toutefois : taille, dessin, parfum et degré de dorure ne sont pas identiques d’une recette à l’autre.</p>

        <h2>Les principales étapes de préparation</h2>
        <p>Sans fixer de recette unique, la préparation suit généralement plusieurs étapes :</p>
        <ol>
          <li>Préparer et pétrir une pâte dont la composition dépend de la recette choisie.</li>
          <li>Étaler la pâte, la découper en bandes, puis les plier ou les entrelacer pour former chaque pièce.</li>
          <li>Frire les pièces jusqu’à obtenir une coloration régulière, en surveillant la cuisson.</li>
          <li>Les enrober de miel, puis ajouter le sésame pendant que la surface est encore adhérente.</li>
        </ol>
        <p>La finesse de l’abaisse, la tenue du pliage et la température de cuisson influencent la texture. Pour découvrir d’autres références du catalogue, consultez la rubrique <a href="/products/beldi">pâtisseries Beldi</a> ou l’ensemble des <a href="/products">pâtisseries proposées</a>. Ces liens ne signifient pas que la chebakia figure au catalogue.</p>

        <h2>Les ingrédients traditionnellement associés</h2>
        <p>Le miel et le sésame sont fréquemment associés à la chebakia. La pâte peut aussi être parfumée; les choix et les proportions dépendent des recettes. Il vaut donc mieux parler d’ingrédients courants que d’une liste obligatoire. Les informations générales sur la pâtisserie marocaine ne décrivent pas les compositions des produits Les Jumeaux.</p>

        <h2>Quand la chebakia est-elle consommée ?</h2>
        <p>La chebakia est particulièrement liée au Ramadan au Maroc. Elle est souvent évoquée parmi les douceurs servies au moment de la rupture du jeûne, parfois avec une soupe ou du thé. Cette association culturelle ne signifie pas qu’elle soit consommée exclusivement pendant cette période.</p>

        <h2>Chebakia et autres pâtisseries marocaines</h2>
        <p>La chebakia n’est qu’une spécialité parmi de nombreuses pâtisseries marocaines. Les formes, textures et parfums changent selon les préparations. Pour les produits réellement proposés par Les Jumeaux, référez-vous aux fiches du <a href="/products">catalogue</a> plutôt qu’à cet aperçu culturel : la chebakia n’y est pas confirmée.</p>
      `,
      ar: `
        <h2>تاريخ الشباكية</h2>
        <p>الشباكية، المعروفة أيضاً باسم "القريوش" في بعض مناطق المغرب، هي واحدة من أكثر الحلويات التقليدية المحبوبة في المطبخ المغربي. هذه الحلويات المعقدة على شكل زهرة تزين الموائد المغربية منذ قرون، خاصة خلال شهر رمضان المبارك.</p>
        
        <h2>المكونات الأساسية</h2>
        <p>سحر الشباكية يكمن في مكوناتها البسيطة والمتوازنة تماماً:</p>
        <ul>
          <li>دقيق عالي الجودة</li>
          <li>بيض طازج</li>
          <li>ماء زهر البرتقال</li>
          <li>خيوط الزعفران</li>
          <li>عسل نقي</li>
          <li>بذور السمسم</li>
        </ul>
        
        <h2>الطريقة التقليدية</h2>
        <p>صنع الشباكية المثالية يتطلب الصبر والمهارة. يجب رق العجين رقيقاً جداً، ثم تشكيله بعناية وفقاً للنمط الزهري المميز. كل قطعة تُقلى حتى تصبح ذهبية ثم تُغمس فوراً في العسل الدافئ المنقوع بماء زهر البرتقال.</p>
        
        <h2>نصائح للنجاح</h2>
        <p>مفتاح الشباكية المثالية هو الحفاظ على درجة حرارة الزيت المناسبة والعمل بسرعة مع طلاء العسل. يجب أن تكون الحلويات مقرمشة من الخارج مع الحفاظ على قوام رقيق من الداخل.</p>
      `,
    },
    category: "traditions",
    date: "2024-01-15",
    dateModified: "2026-09-25",
    image: "/blog1.png",
    imageAlt: "Chebakias au sésame sur un plateau, avec thé à la menthe et miel",
    readTime: "3 min",
    tags: ["chebakia marocaine", "préparation", "Ramadan", "pâtisserie marocaine"],
  },
  {
    id: 2,
    slug: "moroccan-tea-culture-pastries",
    title: {
      en: "Moroccan Tea Culture and Pastries",
      fr: "Thé marocain et pâtisseries : quels accords choisir ?",
      ar: "ثقافة الشاي المغربي والحلويات",
    },
    excerpt: {
      en: "Discover how traditional Moroccan pastries complement the ritual of tea drinking in Moroccan culture.",
      fr: "Quelques repères pour servir le thé à la menthe avec des pâtisseries marocaines, selon leur douceur et leur texture.",
      ar: "اكتشف كيف تكمل الحلويات المغربية التقليدية طقوس شرب الشاي في الثقافة المغربية.",
    },
    seoTitle: "Thé marocain et pâtisseries : quels accords ? | Les Jumeaux",
    metaDescription: "Comment associer thé à la menthe et pâtisseries marocaines ? Repères de douceur et de texture, avec un exemple du catalogue Les Jumeaux.",
    content: {
      en: `
        <h2>The Sacred Ritual of Moroccan Tea</h2>
        <p>In Morocco, tea is more than just a beverage—it's a sacred ritual that brings families and communities together. The preparation and serving of mint tea, known as "atay," is an art form that has been perfected over generations.</p>
        
        <h2>Perfect Pastry Pairings</h2>
        <p>Traditional Moroccan pastries are specifically designed to complement the strong, sweet flavor of mint tea:</p>
        <ul>
          <li><strong>Gazelle Horns (Cornes de Gazelle):</strong> Delicate almond-filled crescents</li>
          <li><strong>Makroudh:</strong> Semolina pastries filled with dates</li>
          <li><strong>Briouats:</strong> Crispy triangular pastries with various fillings</li>
          <li><strong>Ma'amoul:</strong> Buttery cookies filled with nuts or dates</li>
        </ul>
        
        <h2>The Art of Hospitality</h2>
        <p>Serving tea with pastries is a cornerstone of Moroccan hospitality. Guests are always welcomed with this traditional offering, and refusing is considered impolite. The host takes great pride in presenting an array of homemade sweets alongside perfectly brewed tea.</p>
        
        <h2>Seasonal Variations</h2>
        <p>Different pastries are favored during different seasons and occasions. During Ramadan, honey-soaked pastries like chebakia are preferred, while during celebrations, more elaborate sweets like kaab ghzal take center stage.</p>
      `,
      fr: `
        <p>Le thé à la menthe occupe une place connue dans les pratiques d’accueil au Maroc. Il est souvent servi avec des douceurs, mais il n’existe pas de règle unique pour choisir les pâtisseries. Un accord peut se réfléchir simplement : niveau de sucre, texture et parfums présents dans l’assortiment.</p>

        <h2>Le thé marocain, un geste d’accueil</h2>
        <p>Le service du thé s’inscrit dans des habitudes de convivialité et d’hospitalité. Selon les foyers et les circonstances, le thé peut être proposé avec des pâtisseries ou d’autres aliments. Évitons les formules absolues : les usages ne sont pas identiques dans toutes les familles ni à chaque occasion.</p>

        <h2>Choisir selon la douceur et la texture</h2>
        <p>Pour composer un plateau, commencez par regarder l’équilibre d’ensemble. Si plusieurs pièces sont très sucrées, une pâtisserie plus sobre peut éviter que toutes les saveurs se confondent. Alterner des textures fondantes, friables ou croustillantes rend aussi l’assortiment plus lisible. Ce sont des repères de dégustation, pas des règles traditionnelles obligatoires.</p>

        <h2>Quelles pâtisseries servir avec le thé à la menthe ?</h2>
        <p>La corne de gazelle est une spécialité souvent présentée avec le thé à la menthe. Pour les informations concernant la référence vendue par Les Jumeaux, consultez directement la fiche <a href="/products/corne-de-gazelle">corne de gazelle</a>; les caractéristiques propres au produit doivent être lues sur cette fiche. D’autres idées se trouvent dans la catégorie des <a href="/products/beldi">pâtisseries Beldi</a>.</p>
        <p>Le makroudh, le maâmoul ou les briouates peuvent apparaître dans des discussions plus larges sur les douceurs du Maghreb, mais ils ne sont pas présentés ici comme des références du catalogue Les Jumeaux. Un exemple culturel ne vaut pas annonce de vente.</p>

        <h2>Composer un plateau sans masquer les différences</h2>
        <p>Un assortiment peut réunir quelques pièces de formats et de textures différents plutôt qu’une grande quantité de douceurs semblables. Servez-les en petites portions, puis laissez chacun choisir selon ses goûts. Pour préparer un achat, vérifiez le contenu et les informations affichées sur les fiches du <a href="/products">catalogue</a> : la disponibilité et la composition se contrôlent produit par produit.</p>
      `,
      ar: `
        <h2>الطقوس المقدسة للشاي المغربي</h2>
        <p>في المغرب، الشاي أكثر من مجرد مشروب—إنه طقس مقدس يجمع العائلات والمجتمعات معاً. تحضير وتقديم الشاي بالنعناع، المعروف باسم "أتاي"، هو فن تم إتقانه عبر الأجيال.</p>
        
        <h2>التوافق المثالي مع الحلويات</h2>
        <p>الحلويات المغربية التقليدية مصممة خصيصاً لتكمل النكهة القوية والحلوة للشاي بالنعناع:</p>
        <ul>
          <li><strong>قرون الغزال:</strong> هلال رقيق محشو باللوز</li>
          <li><strong>المقروض:</strong> حلويات السميد المحشوة بالتمر</li>
          <li><strong>البريوات:</strong> حلويات مثلثية مقرمشة بحشوات متنوعة</li>
          <li><strong>المعمول:</strong> بسكويت بالزبدة محشو بالمكسرات أو التمر</li>
        </ul>
        
        <h2>فن الضيافة</h2>
        <p>تقديم الشاي مع الحلويات هو حجر الزاوية في الضيافة المغربية. الضيوف يُستقبلون دائماً بهذا العرض التقليدي، والرفض يُعتبر غير مهذب. المضيف يفتخر بتقديم مجموعة من الحلويات المنزلية إلى جانب الشاي المحضر بإتقان.</p>
        
        <h2>التنويعات الموسمية</h2>
        <p>حلويات مختلفة تُفضل خلال مواسم ومناسبات مختلفة. خلال رمضان، الحلويات المغموسة بالعسل مثل الشباكية مفضلة، بينما خلال الاحتفالات، الحلويات الأكثر تفصيلاً مثل كعب الغزال تأخذ المركز الرئيسي.</p>
      `,
    },
    category: "traditions",
    date: "2024-01-10",
    dateModified: "2026-09-25",
    image: "/blog2.png",
    imageAlt: "Thé versé dans des verres, entouré de plusieurs pâtisseries marocaines",
    readTime: "2 min",
    tags: ["thé marocain", "thé à la menthe", "accords pâtissiers", "hospitalité"],
  },
  {
    id: 3,
    slug: "seasonal-ingredients-moroccan-sweets",
    title: {
      en: "Seasonal Ingredients in Moroccan Sweets",
      fr: "Les ingrédients courants des pâtisseries marocaines",
      ar: "المكونات الموسمية في الحلويات المغربية",
    },
    excerpt: {
      en: "Explore how different seasons influence the ingredients and flavors of traditional Moroccan pastries.",
      fr: "Amandes, sésame, miel, fruits secs et parfums : repères sur des ingrédients courants, sans les confondre avec la composition d’un produit particulier.",
      ar: "استكشف كيف تؤثر الفصول المختلفة على مكونات ونكهات الحلويات المغربية التقليدية.",
    },
    seoTitle: "Ingrédients des pâtisseries marocaines | Les Jumeaux",
    metaDescription: "Tour d’horizon des amandes, du sésame, du miel, des fruits secs et des parfums courants, sans les confondre avec la composition d’un produit précis.",
    content: {
      en: `
        <h2>Spring: Fresh Beginnings</h2>
        <p>Spring in Morocco brings fresh almonds, orange blossoms, and the first harvest of roses. This is the perfect time for delicate pastries that celebrate renewal and freshness.</p>
        
        <h2>Summer: Abundant Harvests</h2>
        <p>The summer months provide an abundance of:</p>
        <ul>
          <li>Fresh figs and dates</li>
          <li>Aromatic herbs like mint and verbena</li>
          <li>Citrus fruits at their peak</li>
          <li>Fresh honey from mountain apiaries</li>
        </ul>
        
        <h2>Autumn: Rich Flavors</h2>
        <p>Autumn brings nuts, dried fruits, and warming spices. This is when traditional pastries become richer and more complex, preparing for the cooler months ahead.</p>
        
        <h2>Winter: Comfort and Warmth</h2>
        <p>Winter pastries focus on warming ingredients like cinnamon, ginger, and preserved fruits. These sweets provide comfort during the cooler months and are often served during family gatherings.</p>
        
        <h2>Preserving Traditions</h2>
        <p>Understanding seasonal ingredients helps preserve the authenticity of Moroccan pastry-making while ensuring the best possible flavors in every creation.</p>
      `,
      fr: `
        <p>Les pâtisseries marocaines utilisent des ingrédients et des parfums variés. Leur présence dépend de la spécialité et de la recette : une liste générale ne permet pas de connaître la composition d’une pâtisserie précise. Voici quelques repères culinaires, distincts des ingrédients des produits vendus par Les Jumeaux.</p>

        <h2>Les amandes</h2>
        <p>Les amandes sont associées à plusieurs pâtisseries du Maghreb, notamment à la corne de gazelle dans les descriptions culinaires courantes. Elles peuvent être moulues, concassées ou utilisées dans une farce selon la préparation. La forme et le dosage varient; il faut consulter la recette ou la fiche d’un produit pour connaître sa composition réelle.</p>

        <h2>Le sésame et le miel</h2>
        <p>Le sésame et le miel sont souvent associés à la chebakia. Le sésame peut apporter une note grillée et une texture, tandis que le miel intervient comme enrobage dans de nombreuses versions. Cela décrit une spécialité en général, pas une méthode ni un approvisionnement propres à une pâtisserie.</p>

        <h2>Fruits secs et épices</h2>
        <p>Dattes, figues, noix et autres fruits secs apparaissent dans des douceurs de différentes régions et traditions. Cannelle, anis ou gingembre peuvent aussi parfumer certaines recettes. Ces exemples ne forment pas une base commune à toutes les pâtisseries marocaines; les associations changent selon le produit et la maison.</p>

        <h2>Fleur d’oranger et autres parfums</h2>
        <p>L’eau de fleur d’oranger est utilisée pour parfumer certaines préparations, notamment des spécialités aux amandes. Son intensité peut rester discrète ou être plus marquée. D’autres recettes privilégient des épices ou des parfums différents : mieux vaut décrire chaque douceur selon sa propre recette.</p>

        <h2>Comment lire la composition d’une pâtisserie ?</h2>
        <p>Pour choisir un produit, fiez-vous à sa fiche plutôt qu’à une description générale de la cuisine marocaine. Les ingrédients, allergènes et caractéristiques doivent être confirmés référence par référence. Les pages de la catégorie <a href="/products/beldi">pâtisseries Beldi</a> et du <a href="/products">catalogue</a> présentent les informations actuellement publiées; cet article ne confirme aucun ingrédient ni aucune provenance pour ces produits.</p>
      `,
      ar: `
        <h2>الربيع: بدايات جديدة</h2>
        <p>الربيع في المغرب يجلب اللوز الطازج وأزهار البرتقال وأول حصاد للورود. هذا هو الوقت المثالي للحلويات الرقيقة التي تحتفل بالتجديد والنضارة.</p>
        
        <h2>الصيف: حصاد وفير</h2>
        <p>أشهر الصيف توفر وفرة من:</p>
        <ul>
          <li>التين والتمر الطازج</li>
          <li>الأعشاب العطرة مثل النعناع واللويزة</li>
          <li>الحمضيات في أوج نضجها</li>
          <li>العسل الطازج من مناحل الجبال</li>
        </ul>
        
        <h2>الخريف: نكهات غنية</h2>
        <p>الخريف يجلب المكسرات والفواكه المجففة والتوابل الدافئة. هذا عندما تصبح الحلويات التقليدية أكثر ثراءً وتعقيداً، استعداداً للأشهر الباردة القادمة.</p>
        
        <h2>الشتاء: الراحة والدفء</h2>
        <p>حلويات الشتاء تركز على المكونات الدافئة مثل القرفة والزنجبيل والفواكه المحفوظة. هذه الحلويات توفر الراحة خلال الأشهر الباردة وغالباً ما تُقدم خلال التجمعات العائلية.</p>
        
        <h2>الحفاظ على التقاليد</h2>
        <p>فهم المكونات الموسمية يساعد في الحفاظ على أصالة صنع الحلويات المغربية مع ضمان أفضل النكهات الممكنة في كل إبداع.</p>
      `,
    },
    category: "tips",
    date: "2024-01-05",
    dateModified: "2026-09-25",
    image: "/blog3.png",
    imageAlt: "Pâtisseries présentées avec des amandes, des dattes, des oranges et du miel",
    readTime: "2 min",
    tags: ["ingrédients", "amandes", "fruits secs", "pâtisserie marocaine"],
  },
]

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug)
}

export function getAllBlogPosts(): BlogPost[] {
  return blogPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}
