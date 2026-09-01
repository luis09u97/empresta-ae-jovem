import { icon } from '../components/Icon.js';

export class LoginView {
  render() {
    return `
      <main id="main-content" class="login-page login-page--simple" tabindex="-1">
        <section class="login-panel" aria-labelledby="login-title">
          <a class="login-brand" href="#/login" aria-label="Empresta Aê — início">
            <span class="brand__mark">${icon('laptop', { size: 26 })}</span>
            <span><strong>Empresta Aê</strong><small>Secretaria Municipal de Educação</small></span>
          </a>
          <div class="login-card">
            <div class="login-card__heading">
              <span class="login-card__icon">${icon('laptop', { size: 25 })}</span>
              <div><p>Sistema interno</p><h2 id="login-title">Entrar no sistema</h2></div>
            </div>
            <form id="login-form" class="login-form" novalidate>
              <div id="login-error" class="form-message form-message--error" role="alert" hidden></div>
              <div class="field">
                <label for="identifier">Nome de usuário</label>
                <input class="input" id="identifier" name="identifier" type="text" autocomplete="username" placeholder="joao.professor" required aria-describedby="identifier-hint" />
                <span id="identifier-hint" class="field__hint">Digite somente o usuário fornecido pela escola.</span>
              </div>
              <div class="field">
                <label for="password">Senha</label>
                <div class="input-group">
                  <input class="input" id="password" name="password" type="password" autocomplete="current-password" placeholder="Digite sua senha" required />
                  <button class="icon-button" type="button" data-action="toggle-password" aria-label="Mostrar senha">${icon('eye')}</button>
                </div>
              </div>
              <button class="button button--primary button--block login-submit" type="submit">
                <span class="login-submit__label">Entrar</span>${icon('arrowRight')}
              </button>
            </form>
            <div class="demo-access">
              <p><span>Ou entre rapidamente para demonstrar</span></p>
              <div class="demo-access__buttons">
                <button type="button" class="demo-user" data-demo-login="teacher">
                  <span class="demo-user__icon">${icon('users')}</span><span><strong>Professor</strong><small>joao.professor</small></span>${icon('chevronRight')}
                </button>
                <button type="button" class="demo-user" data-demo-login="admin">
                  <span class="demo-user__icon">${icon('settings')}</span><span><strong>Administrador</strong><small>admin</small></span>${icon('chevronRight')}
                </button>
              </div>
              <p class="demo-access__password">Senhas: <strong>prof123</strong> e <strong>admin123</strong></p>
            </div>
          </div>
          <p class="login-support">Precisa de ajuda? Procure a equipe de tecnologia da escola.</p>
        </section>
      </main>`;
  }

  bind({ onSubmit, onDemoLogin }) {
    const form = document.querySelector('#login-form');
    const identifier = form.querySelector('#identifier');
    const password = form.querySelector('#password');
    const error = form.querySelector('#login-error');
    const submit = form.querySelector('[type="submit"]');

    const showError = (message) => {
      error.textContent = message;
      error.hidden = false;
      submit.disabled = false;
      submit.classList.remove('is-loading');
      submit.querySelector('.login-submit__label').textContent = 'Entrar';
    };

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      error.hidden = true;
      if (!identifier.value.trim() || !password.value) {
        showError('Preencha o usuário e a senha para continuar.');
        (!identifier.value.trim() ? identifier : password).focus();
        return;
      }
      submit.disabled = true;
      submit.classList.add('is-loading');
      submit.querySelector('.login-submit__label').textContent = 'Entrando…';
      try { await onSubmit(identifier.value, password.value); } catch (reason) { showError(reason.message); }
    });

    document.querySelector('[data-action="toggle-password"]').addEventListener('click', (event) => {
      const visible = password.type === 'text';
      password.type = visible ? 'password' : 'text';
      event.currentTarget.setAttribute('aria-label', visible ? 'Mostrar senha' : 'Ocultar senha');
      event.currentTarget.innerHTML = icon(visible ? 'eye' : 'eyeOff');
      password.focus();
    });

    document.querySelectorAll('[data-demo-login]').forEach((button) => button.addEventListener('click', () => {
      const isAdmin = button.dataset.demoLogin === 'admin';
      onDemoLogin(isAdmin ? 'admin' : 'joao.professor', isAdmin ? 'admin123' : 'prof123');
    }));
  }
}
