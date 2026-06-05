import type { NpcAttitude, NpcAttitudeId } from '../../types/randomNpc'

export const NPC_ATTITUDES: Record<NpcAttitudeId, NpcAttitude> = {
  friendly: {
    id: 'friendly',
    label: 'Дружелюбный',
    description: 'Рад видеть пингвиноида и готов помочь словом.',
    talkEffects: [{ stat: 'mood', value: 4 }],
  },
  neutral: {
    id: 'neutral',
    label: 'Нейтральный',
    description: 'Ни тепло, ни холодно — как чай из автомата.',
    talkEffects: [{ stat: 'mood', value: 1 }],
  },
  suspicious: {
    id: 'suspicious',
    label: 'Подозрительный',
    description: 'Смотрит так, будто вы — подозрительный элемент.',
    talkEffects: [{ stat: 'reputation', value: -2 }, { stat: 'mood', value: -2 }],
  },
  hostile: {
    id: 'hostile',
    label: 'Враждебный',
    description: 'Недоволен всем, особенно пингвинами.',
    talkEffects: [{ stat: 'mood', value: -5 }, { stat: 'reputation', value: -3 }],
  },
  admiring: {
    id: 'admiring',
    label: 'Восхищённый',
    description: 'Считает пингвиноида легендой сектора.',
    talkEffects: [{ stat: 'mood', value: 6 }, { stat: 'reputation', value: 3 }],
  },
  pitying: {
    id: 'pitying',
    label: 'Жалостливый',
    description: 'Жалеет безработного героя — иногда слишком откровенно.',
    talkEffects: [{ stat: 'mood', value: -3 }, { stat: 'money', value: 3 }],
  },
  weird: {
    id: 'weird',
    label: 'Странный',
    description: 'Логика разговора не подчиняется законам Грустнограда.',
    talkEffects: [{ stat: 'mood', value: 5 }, { stat: 'reputation', value: -1 }],
  },
  professional: {
    id: 'professional',
    label: 'Деловой',
    description: 'Говорит как пресс-релиз Мировой Корпорации.',
    talkEffects: [{ stat: 'reputation', value: 2 }],
  },
}

export function getAttitude(id: NpcAttitudeId): NpcAttitude {
  return NPC_ATTITUDES[id]
}
