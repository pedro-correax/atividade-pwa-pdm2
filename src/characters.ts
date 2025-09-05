import Tobirama from "./assets/img/Tobirama.webp";
import Minato from "./assets/img/Minato.PNG.webp";
import Sai from "./assets/img/Sai.webp";
import Shino from "./assets/img/Shino.webp";
import Kiba from "./assets/img/Kiba.webp";
import Temari from "./assets/img/Temari.webp";
import Neji from "./assets/img/Neji.webp";
import RockLee from "./assets/img/RockLee.webp";
import Tsunade from "./assets/img/Tsunade.webp";
import Orochimaru from "./assets/img/Orochimaru.webp";
import Jiraiya from "./assets/img/Jiraiya.PNG.webp";
import Itachi from "./assets/img/Itachi-Uchiha.webp";
import Gaara from "./assets/img/Gaara.PNG.webp";
import Hinata from "./assets/img/Hinata.PNG.webp";
import Shikamaru from "./assets/img/Shikamaru.PNG.webp";
import Kakashi from "./assets/img/Kakashi.webp";
import Sakura from "./assets/img/Sakura.webp";
import Sasuke from "./assets/img/Sasuke.webp";
import Naruto from "./assets/img/Naruto.webp";
import Obito from "./assets/img/Obito.webp";

type Character = {
  name: string;
  image: string;
  description: string[];
};

export const characters: Character[] = [
  {
    name: "Naruto Uzumaki",
    image: Naruto,
    description: [
      "Naruto Uzumaki é o protagonista da série, conhecido por sua energia inesgotável e por nunca desistir de seus sonhos. Desde a infância, enfrentou a dor do isolamento e o preconceito por carregar dentro de si a Raposa de Nove Caudas. Mesmo assim, sua determinação sempre o guiou a seguir em frente, em busca de reconhecimento e de um lugar no coração de sua vila.",
      "Ao longo de sua trajetória, Naruto construiu laços profundos com seus companheiros, encontrando neles a força para superar os desafios mais difíceis. Sua amizade com Sasuke e Sakura foi fundamental para seu crescimento como ninja e como pessoa. Apesar das adversidades, manteve a crença de que a empatia e a esperança podem transformar até os corações mais sombrios.",
      "Seu maior sonho sempre foi se tornar Hokage, não apenas para alcançar poder, mas para ser alguém que protegesse e inspirasse os outros. Com coragem, compaixão e fé no poder da amizade, Naruto se tornou um símbolo de perseverança e esperança no mundo ninja. Sua jornada prova que, com esforço e coração, é possível mudar o próprio destino."
    ]
  },
  {
    name: "Sasuke Uchiha",
    image: Sasuke,
    description: [
      "Sasuke Uchiha é um dos últimos sobreviventes do clã Uchiha, marcado pela tragédia e pela perda de sua família. Desde cedo, foi movido pela sede de vingança contra seu irmão Itachi, o que moldou grande parte de sua personalidade. Seu desejo de poder o levou a caminhos sombrios, afastando-o de seus amigos e da Vila da Folha.",
      "Apesar de sua postura fria e distante, Sasuke sempre carregou dentro de si conflitos internos intensos. Sua ligação com Naruto e Sakura, mesmo quando tentava ignorá-la, sempre foi um elo que o puxava de volta para sua verdadeira essência. Essa dualidade entre o ódio e a necessidade de conexão o tornou um personagem complexo e profundo.",
      "Com o tempo, Sasuke amadureceu e passou a compreender melhor as consequências de suas escolhas. Ele decidiu trilhar um caminho solitário, agindo pelas sombras para proteger a vila sem buscar reconhecimento. Sua história é marcada por dor, redenção e pela busca constante de um propósito maior."
    ]
  },
  {
    name: "Sakura Haruno",
    image: Sakura,
    description: [
      "Sakura Haruno começou sua jornada como uma kunoichi comum, muitas vezes insegura e ofuscada pelos talentos de Naruto e Sasuke. No entanto, sua inteligência e dedicação a tornaram uma integrante valiosa da equipe 7. Desde cedo, mostrou determinação em evoluir e encontrar seu verdadeiro papel como ninja.",
      "Com o tempo, Sakura treinou sob a tutela de Tsunade, a lendária Sannin, desenvolvendo grande força física e habilidades médicas excepcionais. Sua evolução foi resultado de esforço e disciplina constantes, que a transformaram em uma das kunoichi mais respeitadas de sua geração. Sua coragem em batalha provou seu valor incontestável.",
      "Mais do que apenas uma guerreira, Sakura é também um símbolo de lealdade e empatia. Sempre cuidou de seus companheiros, estando ao lado deles nos momentos mais difíceis. Sua história mostra como a determinação e o crescimento pessoal podem transformar alguém em um pilar essencial para os que ama."
    ]
  },
  {
    name: "Kakashi Hatake",
    image: Kakashi,
    description: [
      "Kakashi Hatake, conhecido como o 'Ninja Copiador', é famoso por seu Sharingan e por sua habilidade em replicar técnicas inimigas. Como líder da equipe 7, ele exerceu grande influência sobre Naruto, Sasuke e Sakura, guiando-os tanto em missões quanto em sua formação pessoal. Apesar de seu jeito descontraído, sempre demonstrou grande responsabilidade e liderança.",
      "Sua juventude foi marcada por perdas dolorosas, incluindo a morte de companheiros próximos. Esses eventos moldaram sua visão do mundo e o tornaram alguém que valoriza profundamente o trabalho em equipe e a proteção dos amigos. Mesmo com seu ar despreocupado, ele carrega um peso emocional intenso em sua jornada.",
      "Kakashi é um exemplo de equilíbrio entre poder, sabedoria e empatia. Ao longo da série, ele evolui de um mestre distante para alguém que compartilha laços fortes com seus alunos. Sua trajetória mostra que, mesmo em meio à dor, é possível encontrar um propósito maior e se tornar um guia para a próxima geração."
    ]
  },
  {
    name: "Jiraiya",
    image: Jiraiya,
    description: [
      "Jiraiya, um dos Lendários Sannin, é lembrado tanto por seu poder quanto por sua personalidade excêntrica e divertida. Mestre de Naruto, foi fundamental no crescimento do protagonista, ensinando-lhe técnicas icônicas como o Rasengan. Apesar de sua aparência descontraída, carregava grande sabedoria e experiência de vida.",
      "Sua vida foi marcada por viagens, batalhas e pela busca incessante da chamada 'criança da profecia', que mudaria o destino do mundo ninja. Esse ideal o motivou a treinar jovens com grande potencial, acreditando que a próxima geração poderia alcançar a paz que ele nunca conseguiu. Seu espírito livre contrastava com a seriedade de sua missão.",
      "A morte de Jiraiya foi um dos momentos mais emocionantes da série, deixando um vazio em Naruto e em todos que o conheceram. Ainda assim, seu legado continuou vivo, pois suas lições e crenças se tornaram parte essencial da jornada de seu discípulo. Ele representa a figura do mestre que guia, inspira e deixa marcas eternas."
    ]
  },
  {
    name: "Tsunade Senju",
    image: Tsunade,
    description: [
      "Tsunade, a Quinta Hokage, é uma das Sannin lendárias e uma das kunoichi mais poderosas de sua época. Especialista em ninjutsu médico, foi responsável por grandes avanços nessa área, salvando inúmeras vidas durante batalhas. Sua força física também é notável, capaz de derrotar inimigos com um único golpe.",
      "Sua juventude foi marcada por tragédias pessoais, incluindo a perda de pessoas que amava, o que a levou a se afastar da vila por muitos anos. Apesar disso, encontrou em Naruto uma fonte de inspiração e esperança, que a fez retomar seu posto como líder de Konoha. Seu temperamento explosivo é equilibrado por sua grande compaixão.",
      "Tsunade representa coragem, liderança e cuidado. Além de governar a vila em tempos difíceis, também foi uma mentora para Sakura, moldando-a em uma kunoichi respeitada. Sua trajetória mostra como a dor pode ser transformada em força e como líderes verdadeiros protegem não apenas com poder, mas também com coração."
    ]
  },
  {
    name: "Orochimaru",
    image: Orochimaru,
    description: [
      "Orochimaru é um dos personagens mais enigmáticos e temidos da série, obcecado pela busca da imortalidade e do conhecimento. Antigo membro dos Sannin e da Vila da Folha, abandonou Konoha para seguir seus experimentos proibidos, tornando-se um dos principais antagonistas da história. Seu intelecto e suas habilidades o tornaram quase impossível de deter.",
      "Apesar de suas ações sombrias, Orochimaru representa a ambição desenfreada e a vontade de superar os limites humanos. Sua jornada é marcada por manipulações, experimentos cruéis e batalhas contra os maiores ninjas do mundo. Seu poder o coloca como uma das figuras mais influentes do enredo.",
      "Curiosamente, mesmo após seus crimes, Orochimaru nunca deixou de ser um personagem essencial para a trama. Ele desempenhou papéis decisivos em momentos críticos, mostrando que sua busca pelo conhecimento e pelo poder o manteria sempre ativo no destino do mundo ninja. Sua presença simboliza a linha tênue entre genialidade e corrupção."
    ]
  },
  {
    name: "Itachi Uchiha",
    image: Itachi,
    description: [
      "Itachi Uchiha é um dos personagens mais complexos e trágicos da série. Conhecido por ser o responsável pelo massacre do clã Uchiha, carregou a imagem de vilão durante boa parte da trama. No entanto, seu verdadeiro objetivo sempre foi proteger a Vila da Folha e garantir a segurança de seu irmão Sasuke.",
      "Desde jovem, Itachi demonstrava habilidades excepcionais e um senso de dever inabalável. Foi forçado a tomar decisões impossíveis, sacrificando sua própria felicidade e reputação em nome da paz. Sua vida foi marcada pela solidão e pela dor de carregar segredos que ninguém mais poderia suportar.",
      "Quando sua verdade finalmente foi revelada, Itachi passou a ser visto não como um traidor, mas como um herói silencioso. Sua história mostra os limites do sacrifício e o preço da lealdade absoluta. Ele representa a figura do guardião que luta nas sombras, aceitando ser odiado para proteger os que ama."
    ]
  },
  {
    name: "Obito Uchiha",
    image: Obito,
    description: [
      "Obito Uchiha começou como um jovem otimista e bondoso, companheiro de equipe de Kakashi e Rin. Durante uma missão, foi dado como morto, mas na verdade sobreviveu e acabou sendo manipulado por Madara Uchiha. Sua transformação em antagonista é um dos arcos mais marcantes da série.",
      "Motivado pela dor da perda e pela desilusão com o mundo, Obito adotou uma visão distorcida, acreditando que apenas um novo mundo ilusório poderia trazer verdadeira paz. Ele se tornou o líder mascarado da Akatsuki, controlando os eventos por trás das sombras e iniciando guerras devastadoras.",
      "Apesar de seus crimes, a humanidade de Obito nunca desapareceu completamente. Seu confronto final contra Naruto e Kakashi revelou seu desejo oculto de redenção. No fim, ele mostrou que até os corações corrompidos podem encontrar um caminho de volta à luz."
    ]
  },
  {
    name: "Gaara",
    image: Gaara,
    description: [
      "Gaara, jinchūriki do Shukaku, teve uma infância marcada pelo isolamento e pelo medo que inspirava em sua própria vila. Visto como uma ameaça desde pequeno, cresceu acreditando que só poderia confiar em si mesmo. Essa solidão o tornou frio, cruel e sedento por violência.",
      "Sua vida mudou após conhecer Naruto, que compartilhou com ele a experiência de ser rejeitado. Inspirado por sua determinação e esperança, Gaara passou a buscar um novo caminho, deixando para trás a escuridão que o consumia. Esse encontro redefiniu sua visão de mundo.",
      "Com o tempo, Gaara se tornou Kazekage, líder respeitado da Vila da Areia e aliado da Vila da Folha. Sua transformação é uma das mais inspiradoras da série, mostrando que até aqueles que vivem na escuridão podem encontrar redenção e se tornar símbolos de esperança."
    ]
  },
  {
    name: "Hinata Hyuga",
    image: Hinata,
    description: [
      "Hinata Hyuga é membro do respeitado clã Hyuga, conhecida por sua timidez e bondade. Desde criança, admirava Naruto, encontrando nele a inspiração para superar suas próprias inseguranças. Apesar das críticas e da pressão dentro de seu clã, sempre buscou se tornar mais forte.",
      "Sua evolução foi gradual, mas constante, marcada por momentos de grande coragem. Hinata demonstrou bravura em batalhas importantes, como quando enfrentou Pain para proteger Naruto. Esses atos mostraram sua força de espírito e determinação em proteger aqueles que ama.",
      "Com o tempo, Hinata se destacou não apenas por suas habilidades, mas também por sua empatia e gentileza. Sua história é de superação pessoal, onde a timidez deu lugar a uma confiança sólida. Ela se tornou um exemplo de como o amor e a coragem podem transformar até os mais inseguros."
    ]
  },
  {
    name: "Shikamaru Nara",
    image: Shikamaru,
    description: [
      "Shikamaru Nara é um gênio estratégico, conhecido por sua mente afiada e capacidade de planejar em segundos. Apesar de sua preguiça e de seu lema de evitar esforços desnecessários, sempre mostrou um senso de responsabilidade profundo quando seus amigos estavam em perigo. Essa dualidade o torna um personagem único.",
      "Após a morte de seu mestre Asuma, Shikamaru assumiu a liderança de seu time e mostrou maturidade impressionante. Sua inteligência se tornou uma das maiores armas de Konoha, sendo fundamental em várias batalhas decisivas. Ele é a personificação da frase 'o cérebro é mais forte que a espada'.",
      "Com o tempo, Shikamaru se tornou um dos ninjas mais confiáveis da vila, atuando como conselheiro direto do Hokage. Sua trajetória mostra como até aqueles que parecem preguiçosos podem carregar dentro de si um potencial incrível, quando guiados por propósito e lealdade."
    ]
  },
  {
    name: "Neji Hyuga",
    image: Neji,
    description: [
      "Neji Hyuga era considerado um prodígio do clã Hyuga, mestre no uso do Byakugan e das técnicas de taijutsu de sua linhagem. Desde cedo, acreditava que estava preso ao destino imposto por sua família, carregando ressentimento e rigidez em suas crenças. Essa visão o tornava frio e distante.",
      "Seu confronto com Naruto foi um marco em sua vida, pois o fez repensar a ideia de que o destino era imutável. A perseverança de Naruto o inspirou a acreditar que era possível mudar seu próprio caminho. Essa mudança de perspectiva o tornou mais humano e próximo de seus companheiros.",
      "Neji demonstrou coragem e altruísmo em várias batalhas, chegando a sacrificar sua vida para proteger aqueles que amava. Sua trajetória, embora curta, deixou uma marca profunda em seus aliados. Ele é lembrado como um exemplo de superação, disciplina e sacrifício."
    ]
  },
  {
    name: "Rock Lee",
    image: RockLee,
    description: [
      "Rock Lee é um ninja único por não possuir talento para ninjutsu ou genjutsu, dedicando-se exclusivamente ao taijutsu. Sua determinação e disciplina o tornaram um dos personagens mais inspiradores da série. Mesmo com suas limitações, nunca desistiu de alcançar seus objetivos.",
      "Seu treinamento intenso sob a orientação de Might Guy o transformou em um verdadeiro guerreiro. Lee é conhecido por sua velocidade e força incríveis, resultado de esforço constante. Ele representa o ideal de que trabalho duro pode superar talento inato.",
      "Mais do que um lutador, Rock Lee é um símbolo de perseverança e fé em si mesmo. Sua alegria, energia e lealdade conquistaram amigos e aliados. Sua história mostra que não existem limites para aqueles que acreditam em seu próprio potencial."
    ]
  },
  {
    name: "Temari",
    image: Temari,
    description: [
      "Temari é uma kunoichi da Vila da Areia, reconhecida por sua inteligência, frieza e habilidade estratégica. Armada com seu leque gigante, é capaz de realizar técnicas devastadoras baseadas em vento. Sua força e controle em combate a tornaram uma ninja respeitada dentro e fora de sua vila.",
      "Ao longo da série, Temari demonstrou ser uma guerreira prática, que valoriza a eficiência e o raciocínio rápido. Sua relação com Shikamaru trouxe momentos de leveza e humor, além de uma parceria poderosa em batalhas. Juntos, eles mostraram como equilíbrio entre razão e emoção pode ser uma arma poderosa.",
      "Temari representa firmeza, independência e liderança. Sua personalidade marcante a destaca entre os ninjas de sua geração. Além de guerreira, tornou-se um símbolo de confiança e respeito, mostrando que as mulheres no mundo ninja têm um papel essencial e transformador."
    ]
  },
  {
    name: "Kiba Inuzuka",
    image: Kiba,
    description: [
      "Kiba Inuzuka, do clã Inuzuka, é sempre visto ao lado de seu fiel companheiro canino, Akamaru. Sua ligação com o animal é um dos exemplos mais fortes de parceria e lealdade na série. Juntos, formam uma dupla poderosa em combate, utilizando técnicas coordenadas que impressionam seus aliados.",
      "Impulsivo e energético, Kiba é conhecido por sua competitividade, especialmente em relação a Naruto. Apesar disso, sempre demonstrou lealdade e coragem, estando disposto a se arriscar para proteger seus amigos. Sua determinação é um traço que o torna querido por muitos.",
      "Kiba representa amizade, espírito de equipe e companheirismo. Sua relação com Akamaru vai além do vínculo de mestre e animal, sendo um verdadeiro elo de irmandade. Ele mostra que a força não está apenas no indivíduo, mas na confiança e no apoio mútuo."
    ]
  },
  {
    name: "Shino Aburame",
    image: Shino,
    description: [
      "Shino Aburame é um ninja reservado e enigmático, especialista no uso de insetos como arma. Pertencente ao clã Aburame, domina técnicas únicas que o tornam imprevisível em combate. Sua calma e disciplina o destacam em missões que exigem precisão e inteligência.",
      "Apesar de muitas vezes ser subestimado, Shino provou ser um aliado confiável e poderoso. Sua personalidade séria e introspectiva esconde um coração leal e protetor em relação aos seus amigos. Ele prefere observar e analisar antes de agir, o que faz dele um estrategista nato.",
      "Shino é um exemplo de que a verdadeira força muitas vezes está na discrição e no controle. Sua trajetória mostra que nem sempre os mais chamativos são os mais importantes, e que habilidades únicas podem ser decisivas em momentos cruciais."
    ]
  },
  {
    name: "Sai",
    image: Sai,
    description: [
      "Sai foi introduzido como substituto de Sasuke na equipe 7, trazendo consigo uma personalidade fria e dificuldades em se conectar emocionalmente. Criado pela fundação Raiz, foi treinado para suprimir sentimentos e agir apenas como uma arma. Isso o tornava distante de seus companheiros inicialmente.",
      "Com o tempo, Sai começou a aprender sobre a importância das emoções e das relações humanas. Naruto e Sakura foram fundamentais nesse processo, ajudando-o a abrir seu coração. Sua habilidade artística também se tornou uma extensão de sua personalidade, mostrando sua sensibilidade escondida.",
      "Sai é um exemplo de transformação e aprendizado. Ele representa a ideia de que ninguém está condenado a viver preso ao passado ou a um sistema rígido. Sua jornada é marcada pela descoberta do valor da amizade, da empatia e da autenticidade."
    ]
  },
  {
    name: "Minato Namikaze",
    image: Minato,
    description: [
      "Minato Namikaze, o Quarto Hokage, ficou conhecido como o 'Relâmpago Amarelo de Konoha' devido à sua velocidade inigualável. Um dos ninjas mais talentosos de sua geração, desenvolveu técnicas lendárias como o Rasengan e a técnica do Deus Voador do Trovão. Sua presença em batalha era temida por aliados e inimigos.",
      "Além de sua força, Minato era reconhecido por sua inteligência, calma e senso de responsabilidade. Seu maior ato de sacrifício foi selar a Raposa de Nove Caudas dentro de seu filho, Naruto, acreditando em seu potencial de mudar o mundo. Esse ato mostrou sua fé inabalável na próxima geração.",
      "Minato representa o equilíbrio entre poder e compaixão. Como Hokage, protegeu sua vila com bravura e deixou um legado que perdurou mesmo após sua morte. Sua história é marcada pela coragem de enfrentar o impossível e pela inspiração que continua a guiar os ninjas de Konoha."
    ]
  },
  {
    name: "Tobirama Senju",
    image: Tobirama,
    description: [
      "Tobirama Senju, o Segundo Hokage, foi um dos ninjas mais poderosos de sua época e responsável por inúmeras inovações em Konoha. Criou técnicas icônicas, como o Edo Tensei, além de sistemas administrativos que estruturaram a vila. Sua mente estratégica o tornou uma figura essencial na consolidação do poder de Konoha.",
      "Apesar de seu caráter rígido e pragmático, Tobirama sempre buscou a estabilidade e a ordem para proteger a vila. Sua relação com o clã Uchiha, marcada por desconfiança, foi um dos fatores que moldaram a história futura. Mesmo com sua postura dura, suas intenções eram voltadas para a preservação da paz.",
      "Tobirama é lembrado como um líder firme, inovador e implacável. Sua herança inclui tanto avanços notáveis quanto dilemas éticos que impactaram gerações futuras. Ele é um exemplo de como grandes líderes carregam consigo decisões difíceis e consequências duradouras."
    ]
  }
];
