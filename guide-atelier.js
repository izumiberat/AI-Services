/* Visite guidée des maquettes atelier (Suivi atelier, Planning J+1), FR / EN / JA.
   - proposée une fois à la première visite, jamais imposée ; relancée par le bouton « Guide » ;
   - par onglet (court) ou complète (tous les onglets, reprise possible) ;
   - clavier : ← → pour avancer, Échap pour quitter ; focus gardé dans la bulle puis rendu ;
   - ne modifie aucune donnée : les clics sur la page sont bloqués pendant la visite. */
(function () {
  'use strict';
  var D = document;
  var LG = (D.documentElement.lang || 'fr').slice(0, 2);
  var LI = LG === 'ja' ? 2 : LG === 'en' ? 1 : 0;
  var TOOL = D.getElementById('v-serie') ? 'suivi' : D.getElementById('v-competences') ? 'planning' : null;
  if (!TOOL) return;
  var KEY = 'izutech-guide-' + TOOL;
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(o) { try { var c = load(); for (var k in o) c[k] = o[k]; localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} }
  var REDUCE = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var UI = [
    { guide: 'Guide', menuTab: 'Visite de cet onglet', menuAll: 'Visite complète (tous les onglets)', resume: 'Reprendre la visite complète', keys: 'Pendant la visite : ← → pour avancer, Échap pour quitter.',
      next: 'Suivant', prev: 'Précédent', done: 'Terminer', nextTab: 'Onglet suivant :', close: 'Quitter la visite', step: 'Étape', tab: 'Onglet', of: 'sur',
      welcomeT: 'Première visite ?', welcomeB: 'Une visite guidée présente chaque onglet et chaque partie de la page. Elle se quitte à tout moment et se relance avec le bouton « Guide ». Pendant la visite, la page ne réagit pas aux clics : pour essayer en même temps, ouvrez la maquette dans un second onglet ou une seconde fenêtre.',
      start: 'Commencer la visite', later: 'Plus tard', tour: 'Visite guidée' },
    { guide: 'Guide', menuTab: 'Tour of this tab', menuAll: 'Full tour (all tabs)', resume: 'Resume the full tour', keys: 'During the tour: ← → to move, Esc to leave.',
      next: 'Next', prev: 'Back', done: 'Finish', nextTab: 'Next tab:', close: 'Leave the tour', step: 'Step', tab: 'Tab', of: 'of',
      welcomeT: 'First visit?', welcomeB: 'A guided tour walks you through each tab and each part of the page. You can leave it at any time and restart it with the “Guide” button. During the tour the page ignores clicks: to try things at the same time, open the mock-up in a second tab or window.',
      start: 'Start the tour', later: 'Later', tour: 'Guided tour' },
    { guide: 'ガイド', menuTab: 'このタブのガイド', menuAll: '全体のガイド（すべてのタブ）', resume: '全体のガイドを再開', keys: 'ガイド中：← → で移動、Esc で終了。',
      next: '次へ', prev: '戻る', done: '終了', nextTab: '次のタブ：', close: 'ガイドを終了', step: 'ステップ', tab: 'タブ', of: '/',
      welcomeT: '初めてですか？', welcomeB: 'ガイドで、各タブと画面の各部分を順に説明します。いつでも終了でき、「ガイド」ボタンで再開できます。ガイド中は画面のクリックが無効です。同時に操作したい場合は、別のタブまたはウィンドウでデモを開いてください。',
      start: 'ガイドを始める', later: 'あとで', tour: 'ガイド' }
  ][LI];

  /* Une étape : cible, conteneur à éclairer (facultatif), puis [titre, texte] en FR, EN, JA.
     Titre null = nom de l'onglet, lu dans la barre de navigation. */
  function S(sel, cl, fr, en, ja) { return { sel: sel, cl: cl, t: [fr, en, ja][LI] }; }
  function O(st) { st.open = 1; return st; }
  function N(h, fr, en, ja) { return S('nav a[href="#' + h + '"]', 0, [null, fr], [null, en], [null, ja]); }

  var TOURS = {
    suivi: {
      vue: [
        N('vue', 'La page de la direction : les arrêts, les points en attente et les retards de la semaine, en un coup d\'œil.',
          'The management page: the week\'s stops, items awaiting an answer and delays, at a glance.',
          '管理者向けのページです。今週の停止、回答待ちの事項、遅れを一目で確認できます。'),
        S('#kpis', 0, ['Les chiffres clés', 'Heures d\'arrêt sur 7 jours, part des arrêts avec un motif (objectif 90 %), demandes d\'outils et actions en retard. Vert : tout va bien. Orange ou rouge : à regarder.'],
          ['Key figures', 'Stop hours over 7 days, share of stops with a reason (target 90%), overdue tool requests and actions. Green is fine; orange or red needs a look.'],
          ['主要な数字', '過去7日間の停止時間、理由が記録された停止の割合（目標90％）、期限を過ぎた工具依頼とアクションです。緑は良好、オレンジや赤は確認が必要です。']),
        S('#bars', '.card', ['Heures d\'arrêt par motif', 'Les motifs qui ont coûté le plus d\'heures sur 7 jours : c\'est là qu\'une action rapporte le plus. Une pièce non conforme ouvre deux actions : la qualité trie la pièce, la phase précédente traite la cause.'],
          ['Stop hours by reason', 'The reasons that cost the most hours over 7 days: that is where an action pays off most. A non-conforming part opens two actions: quality sorts the part, the previous phase fixes the cause.'],
          ['理由別の停止時間', '過去7日間で最も時間を失った理由です。ここに手を打つと効果が最も大きくなります。不適合品は2つの対応を開きます。品質が部品を選別し、前工程が原因を対策します。']),
        S('#topEsc', '.card', ['Les points les plus prioritaires', 'Les 4 points ouverts les plus urgents, avec l\'équipe responsable. Le lien ouvre la liste complète.'],
          ['Highest-priority items', 'The 4 most urgent open items, with the team in charge. The link opens the full list.'],
          ['優先度の高い事項', '最も急ぐ未解決事項4件と担当チームです。リンクから一覧全体を開けます。']),
        S('#reset', 0, ['Données d\'exemple', 'Tout est fictif : vous pouvez tout essayer, rien ne sort de ce navigateur. Ce bouton remet les données de départ.'],
          ['Sample data', 'Everything is fictitious: try anything, nothing leaves this browser. This button restores the starting data.'],
          ['サンプルデータ', 'すべて架空のデータなので、自由に試せます。データはこのブラウザの外に出ません。このボタンで初期データに戻せます。']),
        S('.gd-btn', 0, ['Revoir la visite', 'Ce bouton relance la visite à tout moment, pour l\'onglet ouvert ou pour tout le parcours.'],
          ['See the tour again', 'This button restarts the tour at any time, for the open tab or for the whole tool.'],
          ['ガイドをもう一度', 'このボタンでいつでもガイドを再開できます。開いているタブだけ、または全体を選べます。'])
      ],
      arret: [
        N('arret', 'L\'écran de l\'opérateur, sur une tablette près de la machine : un arrêt se note en 3 touches.',
          'The operator\'s screen, on a tablet next to the machine: a stop takes 3 taps.',
          '機械のそばのタブレットで使う、作業者用の画面です。停止は3回のタップで記録できます。'),
        S('#pickM', 0, ['1. Machine', 'Toucher la machine arrêtée (et la palette, sur une machine à 2 palettes). L\'OF en cours s\'affiche dessous, repris du plan diffusé.'],
          ['1. Machine', 'Tap the stopped machine (and the pallet, on a 2-pallet machine). The current order shows underneath, taken from the published plan.'],
          ['1. 機械', '止まった機械をタップします（2パレット機ではパレットも）。下に、配信された計画から作業中のOFが表示されます。']),
        S('#pickC', 0, ['2. Motif', 'Choisir le motif. L\'équipe prévenue est écrite sous chaque motif : personne n\'a besoin de faire suivre. Pièce non conforme : la qualité et la phase précédente sont prévenues.'],
          ['2. Reason', 'Pick the reason. The team that gets notified is written under each reason, so nobody has to pass it on. Non-conforming part: quality and the previous phase are both notified.'],
          ['2. 理由', '理由を選びます。各理由の下に連絡先のチームが書かれているので、誰かが伝え直す必要はありません。不適合品は品質と前工程の両方に連絡されます。']),
        S('#durs', 0, ['3. Durée', 'Une durée toute faite, ou l\'heure de début et de fin.'],
          ['3. Duration', 'A ready-made duration, or the start and end times.'],
          ['3. 時間', '用意された時間を選ぶか、開始と終了の時刻を入力します。']),
        S('#saveNo', '.savebar', ['Enregistrer', 'Motif inconnu ? « Enregistrer sans motif » : l\'opérateur n\'est jamais bloqué. Le chef d\'équipe complète le motif en fin d\'équipe.'],
          ['Save', 'Reason unknown? “Save without a reason”: the operator is never held up. The team leader adds the reason at the end of the shift.'],
          ['保存', '理由が分からないときは「理由なしで保存」を使えば、作業者が止まることはありません。理由は勤務の終わりにチームリーダーが補います。']),
        S('#stopRows', '.card', ['Derniers arrêts', 'Les arrêts saisis, avec un menu pour compléter ceux sans motif. Dessous : ce que les relevés ont permis de régler, à montrer aux opérateurs chaque semaine.'],
          ['Latest stops', 'Logged stops, with a menu to complete those without a reason. Below: what the records made possible, to show operators every week.'],
          ['最近の停止', '記録された停止です。理由のないものはメニューで補えます。その下は記録によって改善できたことで、毎週作業者に見せます。'])
      ],
      demande: [
        N('demande', 'Pour signaler un problème ou un manque sans quitter le poste. La demande part directement à la bonne équipe.',
          'To report a problem or something missing without leaving the workstation. The request goes straight to the right team.',
          '持ち場を離れずに、問題や不足を知らせるための画面です。依頼は担当チームに直接届きます。'),
        S('#pickQ', 0, ['1. Type de demande', 'L\'équipe prévenue est indiquée sous chaque type.'],
          ['1. Type of request', 'The team that gets notified is shown under each type.'],
          ['1. 依頼の種類', '種類ごとに、連絡が届くチームが表示されます。']),
        S('#pickB', 0, ['2. Machine, 3. Est-ce que ça bloque ?', 'Choisir la machine, puis dire si elle est arrêtée : la réponse est alors attendue sous 2 h et la demande passe en tête des points ouverts.'],
          ['2. Machine, 3. Is it blocking?', 'Pick the machine, then say whether it is stopped: an answer is then expected within 2 hours and the request goes to the top of the open items.'],
          ['2. 機械、3. 止まっているか', '機械を選び、止まっているかどうかを選びます。止まっている場合は2時間以内の回答が求められ、未解決事項の先頭に来ます。']),
        S('#qTxt', 0, ['En quelques mots', 'Une phrase suffit. Elle est reprise telle quelle dans Points ouverts.'],
          ['In a few words', 'One sentence is enough. It appears as written in Open items.'],
          ['ひとこと', '一文で十分です。そのまま未解決事項に表示されます。']),
        S('#reqRows', '.card', ['Demandes récentes', 'Avec leur statut. Une demande non résolue reste visible et monte en priorité avec le temps.'],
          ['Recent requests', 'With their status. An unresolved request stays visible and rises in priority over time.'],
          ['最近の依頼', '状態とともに表示されます。未解決の依頼は残り続け、時間とともに優先度が上がります。'])
      ],
      fiche: [
        N('fiche', 'Les points de contrôle de l\'OF en cours, à cocher pièce par pièce.',
          'The inspection points of the current order, ticked part by part.',
          '作業中のOFの検査項目を、1個ずつチェックします。'),
        S('#pickFM', 0, ['Machine', 'Choisir la machine : la fiche de l\'OF prévu s\'affiche.'],
          ['Machine', 'Pick the machine: the sheet for its planned order appears.'],
          ['機械', '機械を選ぶと、予定されたOFの検査シートが表示されます。']),
        S('#fiche', 0, ['La fiche', 'Cocher chaque point mesuré, puis enregistrer. S\'il manque une cote dans le dossier, un bouton envoie la demande en un clic.'],
          ['The sheet', 'Tick each measured point, then save. If a dimension is missing from the file, a button sends the request in one click.'],
          ['検査シート', '測定した項目にチェックして保存します。図面に寸法が足りない場合は、ボタン1つで依頼を送れます。']),
        S('#chkRows', '.card', ['Derniers contrôles', 'Les points cochés par pièce : une fiche incomplète se voit tout de suite.'],
          ['Latest checks', 'Points ticked per part: an incomplete sheet stands out at once.'],
          ['最近の検査', '部品ごとのチェック数です。未完了のシートがすぐに分かります。'])
      ],
      serie: [
        N('serie', 'La procédure de changement de série en 7 étapes, et les temps qui montrent si elle est suivie.',
          'The 7-step changeover procedure, and the times that show whether it is followed.',
          '7ステップの段取り替え手順と、手順が守られているかを示す時間です。'),
        S('#pickSM', 0, ['1. Machine', 'L\'OF qui arrive sur la machine s\'affiche dessous.'],
          ['1. Machine', 'The order coming onto the machine is shown underneath.'],
          ['1. 機械', '次にその機械に入るOFが下に表示されます。']),
        S('#sSteps', '.tablebox', ['2. Étapes de la procédure', 'Cocher chaque étape faite. Une étape sautée se voit dans le suivi sur 7 jours.'],
          ['2. Procedure steps', 'Tick each step done. A skipped step shows in the 7-day follow-up.'],
          ['2. 手順', '終わった手順にチェックします。抜けた手順は7日間の集計に表れます。']),
        S('#sS', '.times', ['3. Heures', 'Machine arrêtée, fin du réglage, 1re pièce au contrôle, 1re pièce validée. Le temps de réglage et l\'attente de la 1re pièce en sont tirés.'],
          ['3. Times', 'Machine stopped, setup finished, first part at inspection, first part approved. Setup time and first-part wait are worked out from these.'],
          ['3. 時刻', '機械停止、段取り完了、初品検査開始、初品合格の時刻です。ここから段取り時間と初品待ち時間を計算します。']),
        S('#sKpi', '.card', ['La procédure est-elle suivie ?', 'Sur 7 jours : changements faits avec toutes les étapes, réglage moyen, attente moyenne de la 1re pièce. Dessous, les derniers changements.'],
          ['Is the procedure followed?', 'Over 7 days: changeovers done with every step, average setup, average first-part wait. Below, the latest changeovers.'],
          ['手順は守られているか', '過去7日間の、全手順を実施した段取り替えの数、平均段取り時間、初品の平均待ち時間です。下に最近の段取り替えが並びます。'])
      ],
      oee: [
        N('oee', 'Une ligne par machine et par jour. L\'OEE se calcule avec les arrêts déjà saisis : il reste 4 chiffres à entrer.',
          'One line per machine and per day. OEE is worked out from the stops already logged: only 4 figures to enter.',
          '機械ごと、1日1行です。OEEは記録済みの停止から計算されるので、入力は4つの数字だけです。'),
        S('#pickOM', 0, ['1. Machine et jour', 'Les arrêts déjà saisis ce jour-là s\'affichent dessous : rien à recompter.'],
          ['1. Machine and day', 'The stops already logged that day show underneath: nothing to count again.'],
          ['1. 機械と日付', 'その日に記録済みの停止が下に表示されるので、数え直す必要はありません。']),
        S('#eOpen', '.times', ['2. Production de la journée', 'Heures d\'ouverture, heures standard produites, pièces bonnes, reprises ou rebut.'],
          ['2. The day\'s production', 'Opening hours, standard hours produced, good parts, rework or scrap.'],
          ['2. その日の生産', '稼働可能時間、生産した標準時間、良品数、手直し・廃棄数です。']),
        S('#eSum', '.card', ['7 derniers jours', 'Disponibilité, performance, qualité et OEE par machine, puis les premiers motifs d\'arrêt.'],
          ['Last 7 days', 'Availability, performance, quality and OEE per machine, then the top stop reasons.'],
          ['直近7日間', '機械ごとの稼働率、性能、品質、OEEと、主な停止理由です。']),
        S('#eRows', '.card', ['Journées déclarées', 'La colonne « Non expliqué » = temps de marche moins heures standard : arrêts non saisis, cadence plus lente, micro-arrêts. C\'est l\'écart à éclaircir au point quotidien.'],
          ['Days entered', 'The unexplained column is running time minus standard hours: unlogged stops, slower pace, micro-stops. That gap is what to clear up at the daily meeting.'],
          ['記録した日', '説明のない時間の列は、稼働時間から標準時間を引いたものです（未記録の停止、遅いサイクル、チョコ停）。毎日の短い打ち合わせで確認する差です。'])
      ],
      consignes: [
        N('consignes', 'Ce que l\'équipe qui part transmet à celle qui arrive : changements, contrôle, consignes. Le chiffre sur l\'onglet = consignes pas encore lues.',
          'What the outgoing shift passes on to the incoming one: changes, inspection, notes. The number on the tab is the notes not yet read.',
          '交代時に、前の勤務帯から次の勤務帯へ伝える内容（変更点、検査、伝達事項）です。タブの数字は未確認の伝達事項の数です。'),
        S('#pickHC', 0, ['1. Machine, 2. Changements', 'Choisir la machine, puis cocher ce qui a changé pendant l\'équipe.'],
          ['1. Machine, 2. Changes', 'Pick the machine, then tick what changed during the shift.'],
          ['1. 機械、2. 変更点', '機械を選び、勤務中に変わった点にチェックします。']),
        S('#pickHQ', 0, ['3. Contrôle après changement', 'Si le résultat est non conforme, une demande part aussi à la qualité, visible dans Points ouverts.'],
          ['3. Check after a change', 'If the result is not conforming, a request also goes to Quality, visible in Open items.'],
          ['3. 変更後の検査', '不適合の場合は品質チームにも依頼が送られ、未解決事項に表示されます。']),
        S('#hTxt', 0, ['4. Consignes et temps de remplissage', 'Ce que l\'équipe suivante doit surveiller. Le temps passé à remplir est noté, pour qu\'il soit compté dans le planning.'],
          ['4. Notes and time taken', 'What the next shift should watch. The time spent filling this in is recorded so it is counted in the plan.'],
          ['4. 伝達事項と記入時間', '次の勤務帯が注意すべきことを書きます。記入にかかった時間も記録し、計画に反映します。']),
        S('#hOpen', '.card', ['Consignes à lire', 'L\'équipe qui arrive les lit et confirme d\'un clic : celle qui part sait que le message est passé.'],
          ['Notes to read', 'The incoming shift reads them and confirms with one click, so the outgoing shift knows the message got through.'],
          ['未確認の伝達事項', '次の勤務帯が読んでクリックで確認します。伝えた側も、伝わったことが分かります。'])
      ],
      outils: [
        N('outils', 'Les demandes de réparation ou d\'achat d\'outils, avec statut et date. Celles qui restent sans réponse remontent automatiquement.',
          'Tool repair or purchase requests, with status and date. Unanswered ones are escalated automatically.',
          '工具の修理・購入の依頼を、状態と日付つきで管理します。回答のない依頼は自動的にエスカレーションされます。'),
        S('#oAdd', '.card', ['Nouvelle demande', 'Outil, machine, type et urgence, puis ajouter.'],
          ['New request', 'Tool, machine, type and urgency, then add.'],
          ['新しい依頼', '工具、機械、種類、緊急度を入れて追加します。']),
        S('#toolRows', '.tablebox', ['Suivi des demandes', 'La colonne Attente compte les jours. Le bouton de statut fait avancer la demande d\'une étape.'],
          ['Request tracking', 'The waiting column counts the days. The status button moves the request one step forward.'],
          ['依頼の追跡', '待ち日数が表示されます。状態ボタンで依頼を次の段階へ進めます。'])
      ],
      actions: [
        N('actions', 'Les actions décidées, chacune avec un responsable et une échéance.',
          'Agreed actions, each with an owner and a due date.',
          '決まったアクションです。それぞれに担当者と期限があります。'),
        S('#actRows', '.tablebox', ['Faire avancer une action', 'Cliquer sur le statut pour le faire avancer. Une action en retard ressort dans la vue d\'ensemble.'],
          ['Moving an action on', 'Click the status to move it on. An overdue action shows up in the Overview.'],
          ['アクションを進める', '状態をクリックすると次に進みます。期限切れのアクションは概要に表示されます。'])
      ],
      ouverts: [
        N('ouverts', 'Tout ce qui attend une réponse (arrêts, demandes, outils, actions), chacun avec une équipe et un délai. Le chiffre sur l\'onglet = nombre de points ouverts.',
          'Everything awaiting an answer (stops, requests, tools, actions), each with a team and a deadline. The number on the tab is the count of open items.',
          '回答待ちのすべて（停止、依頼、工具、アクション）を、担当チームと期限つきで一覧にします。タブの数字は未解決事項の件数です。'),
        S('#oFilt', 0, ['Filtrer par équipe', 'Chaque équipe voit ce qui la concerne.'],
          ['Filter by team', 'Each team sees what concerns it.'],
          ['チームで絞り込む', '各チームが自分の担当分を見られます。']),
        S('#openRows', '.tablebox', ['La liste', 'Priorité calculée automatiquement (P1 = le plus urgent). Le bouton de chaque ligne prend le point en charge, le fait avancer ou le résout.'],
          ['The list', 'Priority is worked out automatically (P1 = most urgent). The button on each line takes the item on, moves it forward or resolves it.'],
          ['一覧', '優先度は自動で計算されます（P1が最優先）。各行のボタンで、引き受け・前進・解決ができます。']),
        S('#histRows', '.tablebox', ['Historique', 'Chaque changement est gardé avec l\'heure. Une erreur de clic s\'annule d\'ici.'],
          ['History', 'Every change is kept with its time. A wrong click can be undone from here.'],
          ['履歴', '変更はすべて時刻つきで残ります。誤ってクリックしても、ここから元に戻せます。'])
      ],
      remontees: [
        N('remontees', 'Ce qui doit monter d\'un niveau. Chaque remontée dit à qui elle va et pourquoi.',
          'What needs to go up a level. Each escalation says who it goes to and why.',
          '上の段階へ上げるべき事項です。それぞれ、誰に、なぜ上がるのかが書かれています。'),
        S('#escList', 0, ['Calcul automatique', 'Les remontées se calculent à partir des seuils de l\'onglet Règles : personne n\'a à les surveiller.'],
          ['Worked out automatically', 'Escalations come from the thresholds in the Rules tab: nobody has to watch for them.'],
          ['自動で計算', 'ルールタブのしきい値から自動で計算されるので、誰かが見張る必要はありません。'])
      ],
      regles: [
        N('regles', 'Les seuils de remontée et l\'équipe prévenue pour chaque motif. Ce sont des propositions, à valider par l\'entreprise.',
          'Escalation thresholds and the team notified for each reason. They are proposals for the company to confirm.',
          'エスカレーションのしきい値と、理由ごとの連絡先チームです。会社で確認していただくための案です。'),
        S('#v-regles .rules', 0, ['Seuils', 'Changer un chiffre met à jour les remontées tout de suite.'],
          ['Thresholds', 'Changing a figure updates escalations straight away.'],
          ['しきい値', '数字を変えると、エスカレーションがすぐに更新されます。']),
        S('#ownRows', '.tablebox', ['Qui est prévenu', 'L\'équipe prévenue pour chaque motif ; le nom d\'une personne est facultatif. Le changement s\'applique tout de suite. La ligne « cause à la phase précédente » dit qui traite la cause d\'une pièce non conforme.'],
          ['Who is notified', 'The team notified for each reason; a person\'s name is optional. Changes apply straight away. The “cause at the previous phase” row says who handles the cause of a non-conforming part.'],
          ['連絡先', '理由ごとの連絡先チームです。個人名は任意です。変更はすぐに反映されます。「前工程での原因対策」の行で、不適合品の原因対策の担当を決めます。']),
        S('#v-regles .cnx', 0, ['ERP (Sage X3), Power BI, OEE', 'D\'où viennent les données (X3), où vont les arrêts et l\'OEE (Power BI), et ce que ce suivi ajoute à un outil d\'OEE : le motif, l\'action et le responsable.'],
          ['ERP (Sage X3), Power BI, OEE', 'Where the data comes from (X3), where stops and OEE go (Power BI), and what this log adds to an OEE tool: the reason, the action and the owner.'],
          ['ERP（Sage X3）、Power BI、OEE', 'データの取得元（X3）、停止とOEEの出力先（Power BI）、そしてOEEツールにこの記録が加えるもの（理由・対応・担当）。'])
      ]
    },
    planning: {
      plan: [
        N('plan', 'Le plan de demain se calcule tout seul à partir des OF, des pièces, des compétences et des règles. Le planificateur vérifie, ajuste si besoin et diffuse avant l\'heure limite (16 h par défaut, réglable dans Règles). Le plan du jour, déjà donné aux opérateurs, ne change pas. Astuce : la visite bloque les clics ; pour essayer en même temps, ouvrez la maquette dans un second onglet.',
          'Tomorrow\'s plan is worked out automatically from orders, parts, skills and rules. The planner checks it, adjusts if needed and shares it before the deadline (4 pm by default, set in Rules). Today\'s plan, already given to the operators, does not change. Tip: the tour blocks clicks; to try things at the same time, open the mock-up in a second tab.',
          '翌日の計画は、OF、部品、スキル、ルールから自動で計算されます。計画担当者が確認し、必要なら調整して期限（初期値16時、ルールで変更可）までに配信します。作業者に渡した本日の計画は変わりません。ヒント：ガイド中はクリックできません。同時に操作するには、別のタブでデモを開いてください。'),
        S('#calcbar', 0, ['Recalculer le plan', 'Après une modification (OF, pièces, compétences, règles), ce bouton met le plan à jour. L\'état du calcul est écrit à côté.'],
          ['Recalculate plan', 'After a change (orders, parts, skills, rules), this button updates the plan. The calculation status is shown next to it.'],
          ['計画を再計算', 'OF、部品、スキル、ルールを変更したら、このボタンで計画を更新します。計算の状態が横に表示されます。']),
        O(S('#v-plan details.how', 0, ['Comment le plan est calculé', 'Les règles du calcul, en clair. Ouvert ici pour la visite ; hors visite, un clic sur le titre le déplie ou le replie.'],
          ['How the plan is calculated', 'The calculation rules in plain words. Opened here for the tour; outside the tour, a click on the title opens or closes it.'],
          ['計画の計算方法', '計算のルールを分かりやすく説明しています。ガイド中はここで開いています。通常はタイトルをクリックすると開閉できます。'])),
        S('#rPri', '.prio', ['Ordre de priorité', 'Comment ranger les OF. Par défaut : R0, puis WA, puis jours de retard. Le plan se recalcule avec l\'ordre choisi.'],
          ['Priority order', 'How orders are ranked. By default: R0, then WA, then days late. The plan is recalculated with the chosen order.'],
          ['優先順位', 'OFの並べ方を選びます。初期設定はR0、次にWA、次に遅れ日数の順です。選んだ順で計画が再計算されます。']),
        S('#kpis', 0, ['Chiffres clés', 'Capacité planifiée, heures de réglage évitées (et celles qu\'un regroupement par pièce éviterait), OF bloqués à débloquer avant la diffusion, OF reportés, marge gardée pour les R0.'],
          ['Key figures', 'Planned capacity, setup hours saved (and those grouping by part would save), blocked orders to clear before sharing, orders pushed back, margin kept for R0s.'],
          ['主要な数字', '計画した稼働率、削減できた段取り時間（部品ごとにまとめれば省ける時間も）、配信までに解消すべき未準備のOF、先送りしたOF、R0用の余裕です。']),
        S('#fins', 0, ['Quand chaque OF sera fini', 'Fin prévue face au besoin, et ce qu\'il faut dire au client. Sous le tableau, « Copier les nouvelles dates pour le service client » prépare un texte à coller dans un e-mail.'],
          ['When each order will be finished', 'Planned finish against the need date, and what to tell the customer. Below the table, “Copy the new dates for customer service” prepares a text to paste into an email.'],
          ['各OFの完了予定', '必要日に対する完了予定と、顧客に伝える内容です。表の下の「顧客対応用に新しい日付をコピー」で、メールに貼り付ける文章を用意できます。']),
        S('#adh', 0, ['Le plan d\'hier a-t-il été tenu ?', 'Prévu et fait, OF par OF. Le motif de chaque écart est repris des arrêts enregistrés dans votre outil de suivi des arrêts, importés sans ressaisie (ici, données d\'exemple). Un OF bloqué en production (pièce non conforme, problème à régler) est compté non fait et sort du plan : il passe dans la vérification, en attente d\'une action.'],
          ['Was yesterday\'s plan kept?', 'Planned and done, order by order. The reason for each gap comes from the stops recorded in your stop-tracking tool, imported with no double entry (sample data here). An order blocked in production (non-conforming part, problem to solve) counts as not done and leaves the plan: it moves to the pre-share check, waiting for an action.'],
          ['昨日の計画は守られたか', 'OFごとの予定と実績です。差の理由は、既存の停止管理ツールに記録された停止から取り込みます（二重入力なし、ここでは例のデータ）。製造で停止したOF（不適合品、要対応の問題）は未完了として扱われ、計画から外れて配信前の確認に移り、対応を待ちます。']),
        S('#load4', 0, ['Charge à 4 semaines et goulots', 'La charge de chaque machine semaine par semaine, face à sa capacité. Au-delà de 100 %, un goulot est signalé à l\'avance. Les besoins par pièce se modifient dessous.'],
          ['4-week load and bottlenecks', 'Each machine\'s load week by week against its capacity. Above 100%, a bottleneck is flagged in advance. Needs per part can be edited below.'],
          ['4週間の負荷とボトルネック', '機械ごと・週ごとの負荷と能力の比較です。100％を超えると、ボトルネックが前もって表示されます。品番ごとの必要数は下で変更できます。']),
        S('#valid', 0, ['Vérification avant diffusion', 'Le travail du planificateur avant la diffusion : lire chaque point ; « Appliquer » une solution proposée, ou prévenir la personne indiquée ; cocher « Vu » quand c\'est traité ou accepté (« Vu » ne change pas le plan, il garde la trace). Puis « Valider et diffuser le plan » : le plan est figé, daté, et l\'atelier le voit machine par machine.'],
          ['Check before sharing', 'The planner\'s job before sharing: read each item; “Apply” an offered fix, or tell the person shown; tick “Seen” when it is handled or accepted (“Seen” does not change the plan, it keeps a record). Then “Approve and share the plan”: the plan is frozen, dated, and the shop floor sees it machine by machine.'],
          ['配信前の確認', '配信前の計画担当者の作業です。各項目を読み、提案された解決策を「適用」するか、表示された担当者に連絡します。対応済みまたは受け入れる場合は「確認済み」にチェックします（計画は変わらず、記録が残ります）。最後に「承認して計画を配信」を押すと、計画が確定し、現場は機械ごとに確認できます。']),
        S('#board', '.card', ['Répartition des OF par machine', 'Plan de demain seulement : le plan en cours aujourd\'hui ne change pas. On peut déplacer les OF (glisser, menu machine, flèches ↑ ↓) jusqu\'à la diffusion. En haut de chaque colonne, le planificateur peut indiquer un retard pour la machine (panne en cours, arrêt long) ; l\'outil le propose à partir des arrêts du jour importés de votre suivi des arrêts.'],
          ['Orders by machine', 'Tomorrow\'s plan only: today\'s plan does not change. Orders can be moved (drag, machine menu, ↑ ↓ arrows) until the plan is shared. At the top of each column, the planner can set a delay for the machine (ongoing breakdown, long stop); the tool suggests it from today\'s stops imported from your stop tracking.'],
          ['機械別のOF割り当て', '翌日の計画だけが対象で、本日の計画は変わりません。配信まではOFを動かせます（ドラッグ、機械メニュー、↑ ↓）。各列の上で、計画担当者は機械の遅れ（故障中、長い停止）を指定できます。既存の停止管理から取り込んだ本日の停止をもとに候補が出ます。']),
        S('#missCard', 0, ['Ce qui manque pour un plan juste', 'Les données absentes ou estimées qui faussent le calcul. Chaque élément est un lien qui ouvre la valeur à corriger.'],
          ['What is missing for an accurate plan', 'Missing or estimated data that skews the calculation. Each item is a link that opens the value to correct.'],
          ['正確な計画に不足している情報', '計算をゆがめる、不足または推定のデータです。各項目のリンクから、直すべき値を開けます。']),
        S('#tl', '.card', ['Charge par machine et par équipe', 'Le plan de demain, en heures, équipe par équipe. La partie hachurée correspond au retard indiqué pour la machine en haut de sa colonne dans la répartition des OF : ces heures ne sont plus disponibles pour les OF.'],
          ['Load by machine and shift', 'Tomorrow\'s plan in hours, shift by shift. The hatched part is the delay set for the machine at the top of its column in the order allocation: those hours are no longer available for orders.'],
          ['機械・シフト別の負荷', '翌日の計画をシフトごとに時間で表示します。斜線部分は、OF割り当ての各列の上でその機械に指定した遅れです。この時間はOFに使えません。']),
        S('#stops', '.grid', ['Arrêts et actions repris du suivi', 'Chez vous, les arrêts et les actions en cours viennent de votre outil de suivi des arrêts existant, par import, sans ressaisie. Dans cette démonstration, ils sont lus depuis la maquette du journal des arrêts (option), dans ce navigateur.'],
          ['Stops and actions from your tracking', 'At your site, stops and ongoing actions come from your existing stop-tracking tool, by import, with no double entry. In this demo they are read from the stop-log mock-up (optional), in this browser.'],
          ['停止管理から取り込む停止と対応', '実際には、停止と対応中の事項は既存の停止管理ツールから取り込みます（二重入力なし）。このデモでは、停止記録のデモ（オプション）からこのブラウザで読み込みます。']),
        S('#detail', 0, ['Détail par machine', 'Ordre de passage, réglage, usinage, contrôle 3D et opérateur, machine par machine. Cliquer sur une machine pour l\'ouvrir.'],
          ['Detail by machine', 'Sequence, setup, machining, 3D inspection and operator, machine by machine. Click a machine to open it.'],
          ['機械別の詳細', '機械ごとの順番、段取り、加工、3D検査、作業者です。機械をクリックすると開きます。'])
      ],
      of: [
        N('of', 'La liste des OF. Le chiffre sur l\'onglet = OF bloqués. La colonne État, juste après le numéro, dit ce qui manque et qui doit le lever ; les boutons Tous / Bloqués / Prêts filtrent la liste.',
          'The list of orders. The number on the tab is the blocked orders. The Status column, right after the number, says what is missing and who must clear it; the All / Blocked / Ready buttons filter the list.',
          'OFの一覧です。タブの数字は未準備のOFの数です。番号のすぐ後の状態の列に、足りないものと解消する担当者が表示されます。「すべて／未準備／準備済み」ボタンで絞り込めます。'),
        O(S('#imp', '.card', ['Reprendre le fichier Excel', 'Importer le fichier du planning actuel. Le modèle n\'est qu\'un point de départ : l\'import s\'adapte aux colonnes de l\'atelier.'],
          ['Use the planning Excel file', 'Import the current planning file. The template is only a starting point: the import adapts to the shop\'s columns.'],
          ['計画用Excelファイルを取り込む', '現在の計画ファイルを取り込みます。テンプレートは出発点にすぎず、工場の列に合わせられます。'])),
        S('#ofRows', '.tablebox', ['Un OF n\'entre dans le plan que s\'il est prêt', 'Phase précédente finie (l\'ordre des phases vient de la gamme, onglet Pièces), programme validé, outils et matière disponibles. Les cases des colonnes Phase préc. finie, Programme, Outils et Matière : décocher une case bloque l\'OF et le retire du plan ; la recocher l\'y remet au prochain calcul.'],
          ['An order only enters the plan when it is ready', 'Previous operation finished (the order of operations comes from the routing, Parts tab), program approved, tools and material available. The boxes in the Previous op. done, Program, Tools and Material columns: unticking one blocks the order and takes it out of the plan; ticking it again puts it back at the next calculation.'],
          ['準備のできたOFだけが計画に入ります', '前工程の完了（工程の順番は部品タブの工程順）、プログラム承認、工具と材料の準備です。前工程完了・プログラム・工具・材料の列のチェックを外すとOFは止まり、計画から外れます。付け直すと次の計算で計画に戻ります。']),
        S('#ofRows [data-pc]', 0, ['Parcours de la pièce', 'Ouvre la vie de l\'OF d\'une phase à l\'autre : atelier, sous-traitant, qualité, dates et non-conformités. Une non-conformité est rattachée à la phase qui l\'a causée.'],
          ['Part journey', 'Opens the life of the order from one operation to the next: shop, subcontractor, quality, dates and non-conformities. A non-conformity is booked to the operation that caused it.'],
          ['部品の流れ', 'OFの工程ごとの流れ（社内・外注・品質、日付、不適合）を開きます。不適合は発見した工程ではなく、原因となった工程に記録されます。'])
      ],
      competences: [
        N('competences', 'Niveau 0 à 3 par opérateur et par machine (0 = non formé, 3 = autonome).',
          'Level 0 to 3 per operator and per machine (0 = not trained, 3 = fully independent).',
          '作業者ごと・機械ごとのレベル0〜3です（0＝未教育、3＝すべて一人で可能）。'),
        S('#skRows', '.tablebox', ['Changer un niveau', 'Choisir le niveau dans la case. Un opérateur n\'est planifié que sur les pièces dont il a le niveau (niveau requis par pièce : onglet Pièces ; sans niveau connu, laisser 1).'],
          ['Changing a level', 'Pick the level in the cell. An operator is only planned on parts they have the level for (required level per part: Parts tab; if unknown, leave 1).'],
          ['レベルを変える', '欄でレベルを選びます。作業者は、必要なレベルを持つ部品にだけ割り当てられます（部品ごとの必要レベルは部品タブ。不明なら1のまま）。'])
      ],
      pieces: [
        N('pieces', 'Les temps par pièce en minutes, repris de l\'ERP ou du fichier importé : réglage par OF, usinage par pièce, contrôle 3D par lot, niveau requis, machines possibles.',
          'Times per part in minutes, taken from the ERP or the imported file: setup per order, machining per part, 3D inspection per batch, required level, possible machines.',
          'ERPまたは取り込んだファイルからの部品ごとの時間（分）です（OFごとの段取り、1個あたりの加工、ロットごとの3D検査、必要レベル、使える機械）。'),
        S('#ptRows', '.tablebox', ['Valeurs estimées et temps réels', 'La gamme est sous chaque désignation. Sous chaque temps, la moyenne réelle du mois dernier (à partir de 3 OF) : « Reprendre » la met à jour. Les valeurs ≈ sont estimées.'],
          ['Estimated and actual times', 'The routing is under each description. Under each time, last month\'s actual average (from 3 orders): “Use” updates it. Values marked ≈ are estimates.'],
          ['推定値と実績', '工程順は各品名の下にあります。各時間の下に先月の実績平均（3 OF以上）があり、「反映」で更新できます。≈ の付いた値は推定です。'])
      ],
      stock: [
        N('stock', 'Le stock d\'outils et de pièces sous-traitées dont chaque phase a besoin. Le chiffre sur l\'onglet = articles à commander ou en goulot.',
          'Stock of the tools and subcontracted parts each operation needs. The number on the tab is the items to order or causing a bottleneck.',
          '各工程に必要な工具と外注部品の在庫です。タブの数字は、要発注またはボトルネックの品目数です。'),
        S('#stkRows', '.tablebox', ['Stock par phase', 'Pour chaque article : stock, seuil, besoin des OF et délai de réappro. Le seuil est le stock minimum à garder pour l\'article (point de commande, réglé article par article) : il ne dépend pas des OF. Le besoin des OF est ce que les OF prêts vont consommer. Un OF sans sa part est bloqué ; sous le seuil, l\'article est à commander avant de devenir le goulot. La qualité passe en premier : seuls les outils en bon état comptent.'],
          ['Stock by operation', 'For each item: stock, threshold, need of orders and lead time. The threshold is the minimum stock to keep for the item (reorder point, set item by item): it does not depend on orders. The need of orders is what ready orders will consume. An order without its share is blocked; below the threshold, the item should be ordered before it becomes the bottleneck. Quality comes first: only tools in good condition count.'],
          ['工程別の在庫', '品目ごとの在庫、基準、OFの必要数、補充リードタイムです。基準は品目ごとに設定する最低在庫（発注点）で、OFには左右されません。OFの必要数は、準備済みOFが使う数です。割り当てのないOFは未準備になり、基準を下回った品目はボトルネックになる前に発注します。品質が最優先で、良好な状態の工具だけを数えます。'])
      ],
      retards: [
        N('retards', 'Les OF dont la date de besoin client est passée : où leur temps est parti, et à quel service confier chaque cause.',
          'Orders past their customer need date: where their time went, and which team should handle each cause.',
          '納期を過ぎたOFについて、時間がどこで失われたか、各原因をどの部署に任せるかを示します。'),
        S('#rtS', '.tablebox', ['Ce qui retient le plus les OF en retard', 'Le temps perdu par cause (blocages, file d\'attente, arrêts machine), le service concerné et une piste d\'action (suggestion type par cause, l\'action réelle se décide avec l\'équipe). On traite d\'abord le haut du tableau ; une cause qui revient devient un point d\'action.'],
          ['What holds late orders back most', 'Time lost per cause (blocks, queue, machine stops), the team concerned and a lead for action (a standard suggestion per cause; the real action is decided with the team). Start at the top of the table; a recurring cause becomes an action item.'],
          ['遅れたOFを最も止めている原因', '原因別の損失時間（ブロック、待ち行列、機械停止）、担当部署、対策の方向（原因ごとの定型の提案で、実際の対策はチームで決めます）です。表の上から取り組み、繰り返す原因はアクション項目にします。']),
        S('#rtO', '.tablebox', ['OF par OF', 'Où en est chaque OF en retard et ce qui l\'a retenu.'],
          ['Order by order', 'Where each late order stands and what held it back.'],
          ['OFごと', '遅れている各OFの現状と、止めていた原因です。'])
      ],
      regles: [
        N('regles', 'Les réglages qui guident le calcul, modifiables sans toucher au programme.',
          'The settings that drive the calculation, editable without touching the program.',
          '計算の基準となる設定です。プログラムを変えずに変更できます。'),
        S('#v-regles .rules', 0, ['Réglages', 'Heure limite de diffusion, durée d\'une équipe et temps hors production (pauses, réunion, contrôle de la machine, remplissage du rapport et des arrêts, nettoyage) qui donnent les heures utiles, marge pour les R0, machines par opérateur, cycle long, machines indisponibles. Après un changement, recalculer le plan.'],
          ['Settings', 'Sharing deadline, shift length and non-production time (breaks, meeting, machine check, filling in the report and stops, cleaning) that give the productive hours, margin for R0s, machines per operator, long cycle, unavailable machines. After a change, recalculate the plan.'],
          ['設定', '配信期限、シフトの長さと非生産時間（休憩、ミーティング、機械点検、日報・停止の記入、清掃）から稼働時間を出します。ほかにR0用の余裕、作業者あたりの機械数、長サイクル、使えない機械です。変更したら計画を再計算します。']),
        S('#rGrp', '.rule', ['Regrouper les OF d\'une même pièce', 'Désactivé par défaut : les OF suivent l\'ordre de priorité, et le plan montre les heures de réglage qu\'un regroupement éviterait. Activé, le calcul enchaîne les OF de la même pièce.'],
          ['Group orders for the same part', 'Off by default: orders follow the priority order, and the plan shows the setup hours grouping would save. On, the calculation runs orders for the same part one after another.'],
          ['同じ部品のOFをまとめる', '初期設定はオフです。OFは優先順位どおりに並び、まとめた場合に省ける段取り時間が表示されます。オンにすると、同じ部品のOFを続けて計画します。']),
        S('#v-regles .cnx', 0, ['Sage X3, Power BI et suivi des arrêts', 'D\'où viennent les données (OF et gammes de X3, priorités de votre planning Power BI, arrêts et quantités réalisées de votre outil de suivi des arrêts) et où va le plan (Power BI, retour vers X3). Le bouton exporte le plan au format lu par Power BI.'],
          ['Sage X3, Power BI and stop tracking', 'Where the data comes from (orders and routings from X3, priorities from your Power BI planning, stops and actual quantities from your stop-tracking tool) and where the plan goes (Power BI, back to X3). The button exports the plan in a format Power BI reads.'],
          ['Sage X3、Power BI、停止管理', 'データの取得元（OFと工程はX3、優先順位はPower BIの計画、停止と実績数量は既存の停止管理ツール）と計画の出力先（Power BI、X3への戻し）。ボタンでPower BI用の形式で計画を書き出します。'])
      ]
    }
  }[TOOL];

  /* ---------- styles ---------- */
  var css = D.createElement('style');
  css.textContent =
    '.gd-wrap{position:relative;display:inline-block}' +
    '.gd-menu{position:absolute;top:calc(100% + 6px);right:0;z-index:60;min-width:250px;background:var(--panel);color:var(--ink);border:1px solid var(--line);border-radius:10px;box-shadow:0 10px 30px rgba(0,0,0,.18);padding:6px;display:flex;flex-direction:column;gap:2px}' +
    '.gd-menu button{all:unset;box-sizing:border-box;cursor:pointer;padding:9px 10px;border-radius:7px;font:inherit;font-size:14px;color:var(--ink)}' +
    '.gd-menu button:hover,.gd-menu button:focus-visible{background:var(--soft);outline:none}' +
    '.gd-menu p{margin:4px 10px 6px;font-size:12px;color:var(--muted)}' +
    '.gd-block{position:fixed;inset:0;z-index:1000;background:transparent}' +
    '.gd-hole{position:fixed;z-index:1001;border-radius:10px;pointer-events:none;box-shadow:0 0 0 3px var(--accent),0 0 0 200vmax rgba(8,12,18,.58)}' +
    '.gd-hole.none{box-shadow:0 0 0 200vmax rgba(8,12,18,.58);width:0!important;height:0!important;left:50%!important;top:50%!important}' +
    '.gd-pop{position:fixed;z-index:1002;width:min(380px,calc(100vw - 24px));background:var(--panel);color:var(--ink);border:1px solid var(--line);border-radius:12px;box-shadow:0 16px 40px rgba(0,0,0,.28);padding:16px 16px 12px;font-size:15px;line-height:1.45}' +
    '.gd-pop.sheet{left:12px!important;right:12px;width:auto;bottom:calc(12px + env(safe-area-inset-bottom,0px));top:auto!important}' +
    '.gd-pop h2{font-size:16px;margin:0 28px 6px 0;line-height:1.3}.gd-pop h2:focus{outline:none}' +
    '.gd-pop p{margin:0}.gd-meta{font-size:12px;color:var(--muted);margin-bottom:6px;letter-spacing:.02em}' +
    '.gd-x{position:absolute;top:8px;right:8px;width:32px;height:32px;border:0;background:transparent;color:var(--muted);font-size:20px;line-height:1;border-radius:8px;cursor:pointer}' +
    '.gd-x:hover,.gd-x:focus-visible{background:var(--soft);color:var(--ink)}' +
    '.gd-dots{display:flex;gap:4px;margin:12px 0 10px;flex-wrap:wrap}.gd-dots i{width:7px;height:7px;border-radius:50%;background:var(--line)}.gd-dots i.on{background:var(--accent)}' +
    '.gd-bar{display:flex;gap:8px;justify-content:flex-end;align-items:center;flex-wrap:wrap}' +
    '.gd-bar button{font:inherit;font-size:14px;padding:8px 14px;border-radius:8px;border:1px solid var(--line);background:var(--panel);color:var(--ink);cursor:pointer;min-height:38px}' +
    '.gd-bar .gd-go{background:var(--accent);color:var(--accent-ink);border-color:var(--accent);font-weight:600}' +
    '.gd-bar button:focus-visible,.gd-welcome button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}' +
    '.gd-keys{font-size:12px;color:var(--muted);margin-right:auto}' +
    '.gd-welcome{position:fixed;z-index:900;right:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));width:min(340px,calc(100vw - 32px));background:var(--panel);color:var(--ink);border:1px solid var(--line);border-left:4px solid var(--accent);border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.2);padding:14px 14px 12px;font-size:14px;line-height:1.45}' +
    '.gd-welcome b{display:block;font-size:15px;margin-bottom:4px}.gd-welcome .gd-bar{margin-top:10px}' +
    '@media (max-width:640px){.gd-keys{display:none}}' +
    '@media (prefers-reduced-motion:no-preference){.gd-hole{transition:left .2s,top .2s,width .2s,height .2s}.gd-pop{transition:left .2s,top .2s}}';
  D.head.appendChild(css);

  /* ---------- helpers ---------- */
  function el(tag, cls, html) { var e = D.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function navLinks() { return [].slice.call(D.querySelectorAll('header nav a[href^="#"]')); }
  function tabs() { return navLinks().map(function (a) { return a.getAttribute('href').slice(1); }).filter(function (h) { return TOURS[h]; }); }
  function tabName(h) { var a = D.querySelector('header nav a[href="#' + h + '"]'); if (!a) return h; var c = a.cloneNode(true); [].forEach.call(c.querySelectorAll('.count'), function (x) { x.remove(); }); return c.textContent.trim(); }
  function curTab() { var h = location.hash.slice(1), t = tabs(); return t.indexOf(h) >= 0 ? h : t[0]; }
  function visible(e) { return e && e.getClientRects().length > 0 && getComputedStyle(e).visibility !== 'hidden'; }
  function target(st) { var e = D.querySelector(st.sel); if (e && st.cl) e = e.closest(st.cl) || e; return visible(e) ? e : null; }
  function headerH() { var h = D.querySelector('header'); return h ? h.getBoundingClientRect().height : 0; }

  /* ---------- Guide button + menu ---------- */
  var top = D.querySelector('header .top'), reset = D.getElementById('reset');
  if (!top) return;
  var wrap = el('span', 'gd-wrap');
  var btn = el('button', 'small gd-btn', '? ' + esc(UI.guide));
  btn.type = 'button'; btn.setAttribute('aria-haspopup', 'true'); btn.setAttribute('aria-expanded', 'false');
  wrap.appendChild(btn);
  if (reset && reset.parentNode === top) top.insertBefore(wrap, reset); else top.appendChild(wrap);
  var menu = null;
  function closeMenu(focusBtn) { if (!menu) return; menu.remove(); menu = null; btn.setAttribute('aria-expanded', 'false'); if (focusBtn) btn.focus(); }
  function openMenu() {
    closeWelcome(true);
    menu = el('div', 'gd-menu'); menu.setAttribute('role', 'group'); menu.setAttribute('aria-label', UI.tour);
    var r = load().resume, t = tabs();
    var items = [[UI.menuTab + ' : ' + tabName(curTab()), function () { start('tab', t.indexOf(curTab())); }]];
    if (LI === 1 || LI === 2) items[0][0] = UI.menuTab + (LI === 2 ? '：' : ': ') + tabName(curTab());
    if (r != null && r > 0 && r < t.length) items.push([UI.resume + ' (' + UI.tab + ' ' + (r + 1) + ' ' + UI.of + ' ' + t.length + ')', function () { start('all', r); }]);
    items.push([UI.menuAll, function () { start('all', 0); }]);
    items.forEach(function (it) { var b = el('button', '', esc(it[0])); b.type = 'button'; b.onclick = function () { closeMenu(false); it[1](); }; menu.appendChild(b); });
    menu.appendChild(el('p', '', esc(UI.keys)));
    wrap.appendChild(menu); btn.setAttribute('aria-expanded', 'true');
    menu.querySelector('button').focus();
  }
  btn.addEventListener('click', function (e) { e.stopPropagation(); if (menu) closeMenu(false); else openMenu(); });
  D.addEventListener('click', function (e) { if (menu && !wrap.contains(e.target)) closeMenu(false); });
  D.addEventListener('keydown', function (e) {
    if (!menu) return;
    var bs = [].slice.call(menu.querySelectorAll('button')), i = bs.indexOf(D.activeElement);
    if (e.key === 'Escape') { e.preventDefault(); closeMenu(true); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); bs[(i + 1) % bs.length].focus(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); bs[(i - 1 + bs.length) % bs.length].focus(); }
  });

  /* ---------- first-visit offer (non-blocking) ---------- */
  var welcome = null;
  function closeWelcome(mark) { if (welcome) { welcome.remove(); welcome = null; } if (mark) save({ seen: 1 }); }
  if (!load().seen) {
    setTimeout(function () {
      if (load().seen || active) return;
      welcome = el('div', 'gd-welcome');
      welcome.setAttribute('role', 'region'); welcome.setAttribute('aria-label', UI.tour);
      welcome.innerHTML = '<b>' + esc(UI.welcomeT) + '</b><span>' + esc(UI.welcomeB) + '</span><div class="gd-bar"><button type="button" data-w="0">' + esc(UI.later) + '</button><button type="button" class="gd-go" data-w="1">' + esc(UI.start) + '</button></div>';
      welcome.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; closeWelcome(true); if (b.dataset.w === '1') start('all', 0); });
      D.body.appendChild(welcome);
    }, 900);
  }

  /* ---------- lien direct vers la visite complète : ?visite=1 ---------- */
  if (/[?&]visite=1\b/.test(location.search)) setTimeout(function () { if (!active) start('all', 0); }, 700);

  /* ---------- the tour ---------- */
  var active = null, block, hole, pop, lastFocus, raf = 0;
  function start(mode, ti) {
    closeWelcome(true);
    var t = mode === 'all' ? tabs() : [tabs()[ti]];
    active = { mode: mode, tabs: t, ti: mode === 'all' ? ti : 0, si: 0 };
    lastFocus = D.activeElement && D.activeElement !== D.body ? D.activeElement : btn;
    block = el('div', 'gd-block'); hole = el('div', 'gd-hole');
    pop = el('div', 'gd-pop');
    pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'true');
    pop.setAttribute('aria-labelledby', 'gd-t'); pop.setAttribute('aria-describedby', 'gd-b');
    D.body.appendChild(block); D.body.appendChild(hole); D.body.appendChild(pop);
    pop.addEventListener('click', onPopClick);
    D.addEventListener('keydown', onKey, true);
    window.addEventListener('resize', onMove); window.addEventListener('scroll', onMove, true);
    goTab(1);
  }
  function steps() { return TOURS[active.tabs[active.ti]] || []; }
  function goTab(dir) {
    var h = active.tabs[active.ti];
    if (active.mode === 'all') save({ resume: active.ti });
    if (curTab() !== h || location.hash.slice(1) !== h) { location.hash = '#' + h; setTimeout(function () { show(dir); }, 120); }
    else show(dir);
  }
  /* shows step si; if its target is missing, moves on in direction dir */
  var opened = null;
  function unopen() { if (opened) { opened.open = false; opened = null; } }
  function show(dir) {
    var L = steps(), guard = 0;
    unopen();
    while (active.si >= 0 && active.si < L.length && !target(L[active.si]) && L[active.si].sel.indexOf('nav a') !== 0 && guard++ < 50) active.si += dir;
    if (active.si >= L.length) { if (!nextTab()) finish(); return; }
    if (active.si < 0) { active.si = 0; }
    var st = L[active.si], e = target(st);
    if (e && st.open && e.tagName === 'DETAILS' && !e.open) { e.open = true; opened = e; }
    if (e && !e.closest('header')) {
      var r = e.getBoundingClientRect(), hh = headerH(), sheet = innerWidth <= 640;
      var room = innerHeight - hh - (sheet ? 230 : 0);
      var off = r.height + 24 < room && !sheet ? hh + Math.max(12, (room - r.height) / 2.6) : hh + 12;
      var y = scrollY + r.top - off;
      if (Math.abs(r.top - off) > 4) window.scrollTo({ top: Math.max(0, y), behavior: REDUCE ? 'auto' : 'smooth' });
    }
    render(st, e);
  }
  function render(st, e) {
    var L = steps(), last = active.si === L.length - 1, atEnd = last && (active.mode === 'tab' || active.ti === active.tabs.length - 1);
    var title = st.t[0] == null ? tabName(active.tabs[active.ti]) : st.t[0];
    var meta = (active.mode === 'all' ? UI.tab + ' ' + (active.ti + 1) + ' ' + UI.of + ' ' + active.tabs.length + ' · ' : '') + UI.step + ' ' + (active.si + 1) + ' ' + UI.of + ' ' + L.length;
    var nextLbl = atEnd ? UI.done : last ? UI.nextTab + ' ' + tabName(active.tabs[active.ti + 1]) + ' →' : UI.next + ' →';
    var first = active.si === 0 && (active.mode === 'tab' || active.ti === 0);
    pop.innerHTML = '<button type="button" class="gd-x" data-g="x" aria-label="' + esc(UI.close) + '">×</button>' +
      '<div class="gd-meta">' + esc(meta) + '</div><h2 id="gd-t" tabindex="-1">' + esc(title) + '</h2><p id="gd-b">' + esc(st.t[1]) + '</p>' +
      '<div class="gd-dots" aria-hidden="true">' + L.map(function (_, i) { return '<i class="' + (i <= active.si ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
      '<div class="gd-bar"><span class="gd-keys">← → · Esc</span>' + (first ? '' : '<button type="button" data-g="p">← ' + esc(UI.prev) + '</button>') +
      '<button type="button" class="gd-go" data-g="n">' + esc(nextLbl) + '</button></div>';
    active.el = e;
    place();
    setTimeout(place, REDUCE ? 0 : 380);
    pop.querySelector('h2').focus({ preventScroll: true });
  }
  function place() {
    if (!active) return;
    var e = active.el, sheet = innerWidth <= 640, pad = 6;
    pop.classList.toggle('sheet', sheet);
    if (!e || !visible(e)) { hole.className = 'gd-hole none'; if (!sheet) { pop.style.left = Math.max(12, (innerWidth - pop.offsetWidth) / 2) + 'px'; pop.style.top = Math.max(12, (innerHeight - pop.offsetHeight) / 2) + 'px'; } return; }
    hole.className = 'gd-hole';
    var r = e.getBoundingClientRect();
    var x1 = Math.max(4, r.left - pad), y1 = Math.max(4, r.top - pad), x2 = Math.min(innerWidth - 4, r.right + pad), y2 = Math.min(innerHeight - 4, r.bottom + pad);
    hole.style.left = x1 + 'px'; hole.style.top = y1 + 'px'; hole.style.width = Math.max(0, x2 - x1) + 'px'; hole.style.height = Math.max(0, y2 - y1) + 'px';
    if (sheet) return;
    var pw = pop.offsetWidth, ph = pop.offsetHeight, gap = 12, left, topY;
    if (innerHeight - y2 >= ph + gap + 8) { topY = y2 + gap; left = x1; }
    else if (y1 >= ph + gap + 8) { topY = y1 - gap - ph; left = x1; }
    else if (innerWidth - x2 >= pw + gap + 8) { left = x2 + gap; topY = y1; }
    else if (x1 >= pw + gap + 8) { left = x1 - gap - pw; topY = y1; }
    else { left = innerWidth - pw - 16; topY = innerHeight - ph - 16; }
    pop.style.left = Math.min(Math.max(12, left), innerWidth - pw - 12) + 'px';
    pop.style.top = Math.min(Math.max(12, topY), innerHeight - ph - 12) + 'px';
  }
  function onMove() { if (!active || raf) return; raf = requestAnimationFrame(function () { raf = 0; place(); }); }
  function nextTab() { if (active.mode !== 'all' || active.ti >= active.tabs.length - 1) return false; active.ti++; active.si = 0; goTab(1); return true; }
  function next() { if (active.si < steps().length - 1) { active.si++; show(1); } else if (!nextTab()) finish(); }
  function prev() {
    if (active.si > 0) { active.si--; show(-1); }
    else if (active.mode === 'all' && active.ti > 0) { active.ti--; active.si = steps().length - 1; goTab(-1); }
  }
  function finish() { if (active && active.mode === 'all') save({ resume: null }); close(); }
  function close() {
    if (!active) return;
    active = null; unopen();
    [block, hole, pop].forEach(function (x) { if (x) x.remove(); });
    D.removeEventListener('keydown', onKey, true);
    window.removeEventListener('resize', onMove); window.removeEventListener('scroll', onMove, true);
    var f = lastFocus && D.contains(lastFocus) ? lastFocus : btn; try { f.focus({ preventScroll: true }); } catch (e) {}
  }
  function onPopClick(e) { var b = e.target.closest('button[data-g]'); if (!b) return; var g = b.dataset.g; if (g === 'n') next(); else if (g === 'p') prev(); else close(); }
  function onKey(e) {
    if (!active) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
    if (e.key === 'ArrowRight') { e.preventDefault(); next(); return; }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); return; }
    if (e.key === 'Tab') {
      var f = [].slice.call(pop.querySelectorAll('button')); if (!f.length) return;
      var i = f.indexOf(D.activeElement);
      e.preventDefault();
      f[e.shiftKey ? (i <= 0 ? f.length - 1 : i - 1) : (i + 1) % f.length].focus();
    }
  }
})();
