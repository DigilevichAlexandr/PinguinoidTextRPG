/** Флаги сюжета, выставляемые ключевыми решениями игрока */
export const CHOICE_STORY_FLAGS: Record<string, string[]> = {
  // Глава 1
  'ch1-join': ['union-member'],
  'ch1-refuse': ['freelancer'],
  'ch1-loner-mk': ['mk-informant'],
  'ch1-side-batat': ['batat-devotee'],
  'ch1-pelmen-shift': ['pelmeni-hero'],
  'ch1-zyuzya-end': ['zyuzya-friend'],

  // Глава 2
  'ch2-volunteer': ['scientist-ally'],
  'ch2-escape': ['escaped-lab'],
  'ch2-betray': ['betrayed-scientist'],
  'ch2-tunnel': ['tunnel-explorer'],

  // Глава 3
  'ch3-destroy': ['lab-destroyer'],
  'ch3-join': ['lab-accomplice'],
  'ch3-leak': ['lab-whistleblower'],
  'ch3-free-zyuzya': ['saved-zyuzya'],

  // Глава 4
  'ch4-open': ['bar-founder'],
  'ch4-sell-mk': ['sold-bar-mk'],
  'ch4-burn': ['burned-bar'],
  'ch4-concert-end': ['bar-concert'],

  // Глава 5
  'ch5-monopoly': ['batat-monopoly'],
  'ch5-shared': ['batat-shared-market'],
  'ch5-bankrupt': ['batat-bankrupt'],
  'ch5-patent-farm': ['ai-batat-patent'],

  // Глава 6
  'ch6-forgive': ['forgave-scientist'],
  'ch6-expose': ['exposed-scientist'],
  'ch6-merge': ['merged-scientist'],

  // Глава 7
  'ch7-batat-win': ['batat-war-win'],
  'ch7-carrot-win': ['carrot-war-win'],
  'ch7-treaty': ['crop-treaty'],

  // Глава 8
  'ch8-real': ['real-elon'],
  'ch8-fake': ['exposed-mk-elon'],
  'ch8-complex': ['complex-avatar'],
  'ch8-launch-go': ['rocket-launched'],

  // Глава 9
  'ch9-strike-win': ['saved-garbage-men'],
  'ch9-strike-robots': ['robot-alliance'],
  'ch9-accept': ['garbage-compromise'],

  // Глава 10 — финальный выбор
  'ch10-door-work': ['final-path-work'],
  'ch10-door-freedom': ['final-path-freedom'],
  'ch10-door-merge': ['final-path-merge'],
  'ch10-work-accept': ['final-work-accept'],
  'ch10-work-reform': ['final-work-reform'],
  'ch10-freedom-destroy': ['final-freedom-destroy'],
  'ch10-freedom-balance': ['final-freedom-balance'],
  'ch10-merge-yes': ['final-merge-yes'],
  'ch10-farewell-back': ['farewell-all-heroes'],
}
