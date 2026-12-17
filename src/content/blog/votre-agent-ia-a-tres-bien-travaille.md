---
title: "Votre agent IA a très bien travaillé, hélas"
description: "Le produit était indisponible, il en a commandé un autre et n’a dérangé personne. Le harnais est le programme qui tient un agent IA et lui évite ce genre d’initiative."
pubDate: 2026-12-16
draft: false
translation: your-ai-agent-did-an-excellent-job
---

Les agents IA savent aujourd'hui réserver un train ou remplir un panier pendant que vous buvez votre café. La démonstration est généralement bluffante.

La situation se complique quand on passe à l'automatisation, par exemple avec un test qui vérifie chaque jour qu'un site fonctionne encore. On décrit à l'agent un parcours en français, comme l'achat d'un produit précis, et il l'effectue une première fois sur le vrai site. Ses gestes sont enregistrés, puis rejoués pendant des mois sans qu'aucune IA n'intervienne. Une erreur commise le premier jour sera donc répétée avec une grande régularité.

Supposons que le produit soit indisponible ce jour-là. C'est une information utile, et à peu près la seule que l'on attendait du test. L'agent, qui ne veut décevoir personne, choisit un article comparable et termine la commande sans incident. Le test passe au vert. Le produit, lui, est toujours indisponible, mais plus personne n'a de raison de s'en apercevoir.

Le choix des boutons réserve d'autres surprises. Pour cliquer, l'agent doit désigner un élément de la page, et « le troisième bouton en partant du haut » convient parfaitement jusqu'à ce que quelqu'un en ajoute un quatrième au-dessus. S'il ne trouve aucun repère valable, il arrive aussi qu'il en invente un. Le résultat est très bien écrit et ne correspond à rien.

On peut attendre que le prochain modèle soit meilleur, et il le sera probablement. Mais un modèle de langage, seul, ne fait que produire du texte. Pour ouvrir une page ou cliquer sur un bouton, il a besoin d'un programme qui lui fournit des outils et exécute ses demandes. Ce même programme décide aussi du moment où il doit s'arrêter. On l'appelle le harnais, parce qu'il tient l'agent autant qu'il lui permet d'avancer. Le modèle et son harnais forment ce qu'on appelle un agent.

Les assistants grand public ont aussi le leur. Comme il doit convenir à celui qui prépare ses vacances autant qu'à celui qui relit un contrat, il reste assez accommodant. Un harnais spécialisé n'encadre qu'une seule tâche, et peut donc se montrer nettement plus pointilleux.

Il est tentant de régler la question en écrivant « n'invente jamais de repère » dans les instructions données au modèle. C'est une bonne idée, et il en tiendra compte la plupart du temps. L'ennui est qu'une seule exception suffit à fausser un test pour des mois. Le harnais, lui, peut vérifier. Il garde la liste des boutons réellement présents sur la page et, si l'agent veut cliquer sur un bouton qui n'y figure pas, il refuse. L'agent est libre de ne pas être d'accord, mais il devra en choisir un qui existe.

Reste à répartir le travail. Le harnais vérifie facilement qu'un repère ne désigne qu'un seul bouton. Le modèle est mieux placé pour deviner qu'un prix changera, alors qu'un bouton « Ajouter au panier » gardera probablement son nom. Il faut aussi lui donner un moyen officiel d'annoncer une mauvaise nouvelle, faute de quoi il s'arrangera pour qu'elle soit bonne. Un budget maximal complète l'ensemble, car un agent perdu peut tourner en rond avec une patience admirable, et chaque tour est facturé.

On y gagne des tests plus fiables et une facture dont on connaît le plafond. Les contrôles restent aussi en place le jour où l'on change de modèle.

En contrepartie, un harnais est un logiciel, qu'il faut maintenir et qui aura ses propres bugs. S'il est trop strict, il bloquera des actions parfaitement légitimes, et seuls des benchmarks permettent de trouver le bon réglage. Enfin, l'agent ne sera plus bon qu'à cette tâche, ce qui était après tout le but.

Même le meilleur harnais ne garantit pas que la demande a été bien comprise, car un bouton qui existe n'est pas toujours le bon. Il faut donc garder l'humain dans la boucle. L'agent propose un test, et une personne le relit avant de le mettre en service. Le harnais peut aussi prévoir que l'agent s'arrête en chemin pour lui poser une question, par exemple lorsque le produit est indisponible.

Faut-il construire un harnais à chaque fois ? Pour une tâche ponctuelle dont le résultat est relu aussitôt, un assistant généraliste suffit largement. L'investissement se justifie quand la tâche revient souvent et que son résultat doit servir longtemps sans surveillance. Un test qui échoue finit généralement par attirer l'attention. Un test au vert qui achète autre chose que prévu peut continuer ainsi pendant des années, et l'on se félicitera de n'avoir jamais eu de rupture de stock.
