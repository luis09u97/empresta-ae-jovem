import { Modal } from './Modal.js';
import { icon } from './Icon.js';
import { STORAGE_KEYS } from '../utils/constants.js';

const tutorials = {
  teacher: [
    ['home', 'Dashboard', 'Aqui você vê rapidamente seus empréstimos, equipamentos pendentes e problemas registrados.'],
    ['plus', 'Novo empréstimo', 'Use esta opção para retirar notebooks ou tablets.'],
    ['room', 'Selecionar sala', 'Escolha a sala onde os equipamentos serão utilizados.'],
    ['qr', 'Escanear QR Code', 'Aponte a câmera para o QR Code. Nesta demonstração, a leitura é simulada.'],
    ['edit', 'Digitar código', 'Se preferir, digite o código da etiqueta manualmente.'],
    ['check', 'Confirmar empréstimo', 'Confira os equipamentos e confirme a retirada.'],
    ['return', 'Devolver', 'Depois da aula, identifique todos os itens e confirme a devolução.'],
    ['history', 'Histórico', 'Consulte seus empréstimos anteriores sempre que precisar.'],
  ],
  admin: [
    ['home', 'Dashboard', 'Veja a situação geral dos equipamentos e as pendências da escola.'],
    ['laptop', 'Equipamentos', 'Cadastre e acompanhe notebooks e tablets.'],
    ['users', 'Professores', 'Consulte professores, históricos e bloqueios.'],
    ['room', 'Salas', 'Gerencie os ambientes disponíveis para uso.'],
    ['cart', 'Carrinhos', 'Controle capacidade, localização e equipamentos alocados.'],
    ['maintenance', 'Manutenção', 'Acompanhe ocorrências e registre os reparos concluídos.'],
    ['history', 'Histórico geral', 'Filtre todas as retiradas e devoluções da escola.'],
  ],
};

export class Tutorial {
  constructor(storage = window.localStorage) { this.storage = storage; }
  getState() { try { return JSON.parse(this.storage.getItem(STORAGE_KEYS.TUTORIAL)) ?? {}; } catch { return {}; } }
  setState(role, value) { this.storage.setItem(STORAGE_KEYS.TUTORIAL, JSON.stringify({ ...this.getState(), [role]: value })); }
  shouldStart(role) { return !this.getState()[role]; }

  start(role, showWelcome = true) {
    if (showWelcome) {
      Modal.open({
        title: 'Bem-vindo ao Controle de Equipamentos!',
        content: `<div class="tutorial-welcome"><span>${icon('help', { size: 34 })}</span><h3>Vamos mostrar rapidamente como utilizar o sistema.</h3><p>O tutorial usa palavras simples e leva menos de dois minutos. Você pode reabri-lo em “Como usar”.</p></div>`,
        confirmLabel: 'Começar tutorial',
        cancelLabel: 'Agora não',
        onConfirm: () => { setTimeout(() => this.showStep(role, 0), 210); },
        onClose: () => { if (!this.getState()[role]) this.setState(role, 'dismissed'); },
      });
      return;
    }
    this.showStep(role, 0);
  }

  showStep(role, index) {
    const steps = tutorials[role] ?? tutorials.teacher;
    const [iconName, title, description] = steps[index];
    const isLast = index === steps.length - 1;
    Modal.open({
      title: `Como usar · ${role === 'admin' ? 'Administrador' : 'Professor'}`,
      content: `<div class="tutorial-step"><div class="tutorial-step__progress"><span>Passo ${index + 1} de ${steps.length}</span><div><i style="width:${((index + 1) / steps.length) * 100}%"></i></div></div><span class="tutorial-step__icon">${icon(iconName, { size: 31 })}</span><h3>${title}</h3><p>${description}</p></div>`,
      confirmLabel: isLast ? 'Concluir tutorial' : 'Próximo passo',
      cancelLabel: 'Fechar',
      onConfirm: () => {
        if (isLast) this.setState(role, 'completed');
        else setTimeout(() => this.showStep(role, index + 1), 210);
      },
    });
  }
}
