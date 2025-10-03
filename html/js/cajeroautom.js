// Clase para sistema de cajero automatico 
class Cuenta {
    constructor(numeroCuenta, saldo = 0) {
        this.numeroCuenta = numeroCuenta;
        this.saldo = saldo;
        this.movimientos = [];
    }
    
    consultarSaldo() {
        return this.saldo;
    }
    
    realizarDeposito(monto) {
        this.saldo += monto;
        this.registrarMovimiento('Depósito', monto);
        return true;
    }
    
    realizarRetiro(monto) {
        if (monto <= this.saldo) {
            this.saldo -= monto;
            this.registrarMovimiento('Retiro', -monto);
            return true;
        }
        return false;
    }
    
    consultarMovimientos() {
        return this.movimientos;
    }
    
    registrarMovimiento(tipo, monto) {
        this.movimientos.push({
            fecha: new Date().toLocaleString(),
            tipo,
            monto,
            saldo: this.saldo
        });
    }
}

class CuentaAhorros extends Cuenta {
    constructor(numeroCuenta, saldo = 0) {
        super(numeroCuenta, saldo);
        this.tipo = "Ahorros";
        this.limiteTransferencia = null; // SIN LÍMITE para ahorros
    }
    
    realizarRetiro(monto) {
        if (monto <= this.saldo) {
            return super.realizarRetiro(monto);
        }
        return false;
    }
    
    puedeTransferir(monto) {
        return true; // SIN LÍMITE
    }
}

class CuentaCorriente extends Cuenta {
    constructor(numeroCuenta, saldo = 0) {
        super(numeroCuenta, saldo);
        this.tipo = "Corriente";
        this.limiteTransferencia = 500000; // LÍMITE 500,000 para corrientes
    }
    
    puedeTransferir(monto) {
        return monto <= this.limiteTransferencia;
    }
}

class Cliente {
    constructor(nombre, apellido, email, telefono, tipoId, identificacion, direccion, usuario, contrasena, tipoCuenta) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.email = email;
        this.telefono = telefono;
        this.tipoId = tipoId;
        this.identificacion = identificacion;
        this.direccion = direccion;
        this.usuario = usuario;
        this.contrasena = contrasena;
        this.cuenta = null;
        this.crearCuenta(tipoCuenta);
    }
    
    crearCuenta(tipoCuenta) {
        const numeroCuenta = Math.floor(1000000000 + Math.random() * 9000000000).toString();
        
        if (tipoCuenta === 'ahorros') {
            this.cuenta = new CuentaAhorros(numeroCuenta, 0);
        } else {
            this.cuenta = new CuentaCorriente(numeroCuenta, 0);
        }
        return this.cuenta;
    }
    
    consultarSaldo() {
        return this.cuenta.consultarSaldo();
    }
    
    realizarDeposito(monto) {
        return this.cuenta.realizarDeposito(monto);
    }
    
    realizarRetiro(monto) {
        return this.cuenta.realizarRetiro(monto);
    }
    
    consultarMovimientos() {
        return this.cuenta.consultarMovimientos();
    }
    
    validarClave(clave) {
        return this.contrasena === clave;
    }
    
    cambiarClave(nuevaClave) {
        this.contrasena = nuevaClave;
    }
    
    puedeTransferir(monto) {
        return this.cuenta.puedeTransferir(monto);
    }
}

// Simulación de base de datos en memoria
const clientes = [];
let clienteActual = null;
let intentosLogin = 0;
let loginPasswordInput = '';
let registerPasswordInput = '';

// Inicializar con datos de ejemplo 
function inicializarDatosEjemplo() {
    // Cliente 1 con cuenta de ahorros (SIN LÍMITE)
    const cliente1 = new Cliente('Juan', 'Pérez', 'juan.perez@example.com', '3001234567', 'cedula', '123456789', 'Calle 123', 'juanperez', '1234', 'ahorros');
    cliente1.realizarDeposito(1000000);
    cliente1.realizarRetiro(200000);
    
    // Cliente 2 con cuenta corriente (LÍMITE 500,000)
    const cliente2 = new Cliente('María', 'Gómez', 'maria.gomez@example.com', '3109876543', 'cedula', '987654321', 'Avenida 456', 'mariagomez', '5678', 'corriente');
    cliente2.realizarDeposito(2000000);
    cliente2.realizarRetiro(500000);
    
    clientes.push(cliente1, cliente2);
    console.log('Datos de ejemplo cargados:', clientes);
}

// Inicializar con datos de ejemplo
document.addEventListener('DOMContentLoaded', function() {
    inicializarDatosEjemplo();
    inicializarEventListeners();
});

function inicializarEventListeners() {
    // Referencias a elementos del DOM
    const loginScreen = document.getElementById('login-screen');
    const registerScreen = document.getElementById('register-screen');
    const transactionScreen = document.getElementById('transaction-screen');
    const profileMenu = document.getElementById('profileMenu');

    const loginAlert = document.getElementById('login-alert');
    const registerAlert = document.getElementById('register-alert');
    const transactionAlert = document.getElementById('transaction-alert');

    const goToRegister = document.getElementById('go-to-register');
    const goToLogin = document.getElementById('go-to-login');
    const loginBtn = document.getElementById('login-btn');
    const registerBtn = document.getElementById('register-btn');
    const logoutBtn = document.getElementById('logout-btn');

    const clientName = document.getElementById('client-name');
    const accountNumber = document.getElementById('account-number');
    const accountType = document.getElementById('account-type');
    const accountBalance = document.getElementById('account-balance');
    const transferLimit = document.getElementById('transfer-limit');
    const accountStatus = document.getElementById('account-status');

    const operationSection = document.getElementById('operation-section');
    const configSection = document.getElementById('config-section');
    const depositSection = document.getElementById('deposit-section');
    const withdrawSection = document.getElementById('withdraw-section');
    const transferSection = document.getElementById('transfer-section');
    const movementsSection = document.getElementById('movements-section');
    const movementsList = document.getElementById('movements-list');
    const backToMenu = document.getElementById('back-to-menu');
    const backToMenuFromConfig = document.getElementById('back-to-menu-from-config');

    const depositBtn = document.getElementById('deposit-btn');
    const withdrawBtn = document.getElementById('withdraw-btn');
    const transferBtn = document.getElementById('transfer-btn');
    const balanceBtn = document.getElementById('balance-btn');
    const movementsBtn = document.getElementById('movements-btn');

    const confirmDeposit = document.getElementById('confirm-deposit');
    const confirmWithdraw = document.getElementById('confirm-withdraw');
    const confirmTransfer = document.getElementById('confirm-transfer');

    // Configuración
    const confirmPasswordChange = document.getElementById('confirm-password-change');
    const confirmEmailChange = document.getElementById('confirm-email-change');
    const confirmUsernameChange = document.getElementById('confirm-username-change');
    const confirmPhoneChange = document.getElementById('confirm-phone-change');
    const confirmAddressChange = document.getElementById('confirm-address-change');

    const passwordDisplay = document.getElementById('password-display');
    const regPasswordDisplay = document.getElementById('reg-password-display');

    // Configuración del teclado virtual para login
    document.querySelectorAll('#login-screen .keypad-btn[data-value]').forEach(button => {
        button.addEventListener('click', (e) => {
            const value = e.target.getAttribute('data-value');
            if (loginPasswordInput.length < 4) {
                loginPasswordInput += value;
                updateLoginPasswordDisplay();
            }
        });
    });

    document.getElementById('login-clear-btn').addEventListener('click', () => {
        loginPasswordInput = '';
        updateLoginPasswordDisplay();
    });

    document.getElementById('login-backspace-btn').addEventListener('click', () => {
        loginPasswordInput = loginPasswordInput.slice(0, -1);
        updateLoginPasswordDisplay();
    });

    // Configuración del teclado virtual para registro
    document.querySelectorAll('#register-screen .keypad-btn[data-value]').forEach(button => {
        button.addEventListener('click', (e) => {
            const value = e.target.getAttribute('data-value');
            if (registerPasswordInput.length < 4) {
                registerPasswordInput += value;
                updateRegisterPasswordDisplay();
            }
        });
    });

    document.getElementById('reg-clear-btn').addEventListener('click', () => {
        registerPasswordInput = '';
        updateRegisterPasswordDisplay();
    });

    document.getElementById('reg-backspace-btn').addEventListener('click', () => {
        registerPasswordInput = registerPasswordInput.slice(0, -1);
        updateRegisterPasswordDisplay();
    });

    function updateLoginPasswordDisplay() {
        passwordDisplay.textContent = '*'.repeat(loginPasswordInput.length);
        document.getElementById('password').value = loginPasswordInput;
    }

    function updateRegisterPasswordDisplay() {
        regPasswordDisplay.textContent = '*'.repeat(registerPasswordInput.length);
        document.getElementById('reg-password').value = registerPasswordInput;
    }

    // Funciones de navegación
    goToRegister.addEventListener('click', () => {
        loginScreen.classList.remove('active');
        registerScreen.classList.add('active');
        loginPasswordInput = '';
        updateLoginPasswordDisplay();
    });

    goToLogin.addEventListener('click', () => {
        registerScreen.classList.remove('active');
        loginScreen.classList.add('active');
        registerPasswordInput = '';
        updateRegisterPasswordDisplay();
    });

    // Función para mostrar alertas
    function mostrarAlerta(alertElement, mensaje, tipo = 'error') {
        alertElement.textContent = mensaje;
        alertElement.classList.add(tipo === 'error' ? 'alert-error' : 'alert-success');
        alertElement.style.display = 'block';
        
        setTimeout(() => {
            alertElement.style.display = 'none';
            alertElement.classList.remove('alert-error', 'alert-success');
        }, 5000);
    }

    // Registro de nuevo usuario
    registerBtn.addEventListener('click', () => {
        const nombre = document.getElementById('reg-name').value;
        const apellido = document.getElementById('reg-lastname').value;
        const email = document.getElementById('reg-email').value;
        const telefono = document.getElementById('reg-phone').value;
        const tipoId = document.getElementById('reg-id-type').value;
        const identificacion = document.getElementById('reg-id').value;
        const direccion = document.getElementById('reg-address').value;
        const usuario = document.getElementById('reg-username').value;
        const tipoCuenta = document.getElementById('reg-account-type').value;
        const contrasena = registerPasswordInput;
        
        if (!nombre || !apellido || !email || !telefono || !tipoId || !identificacion || !direccion || !usuario || !tipoCuenta || !contrasena) {
            mostrarAlerta(registerAlert, 'Todos los campos son obligatorios');
            return;
        }
        
        if (contrasena.length !== 4 || !/^\d+$/.test(contrasena)) {
            mostrarAlerta(registerAlert, 'La clave debe tener exactamente 4 dígitos numéricos');
            return;
        }
        
        if (clientes.some(cliente => cliente.usuario === usuario)) {
            mostrarAlerta(registerAlert, 'El usuario ya existe');
            return;
        }
        
        if (clientes.some(cliente => cliente.email === email)) {
            mostrarAlerta(registerAlert, 'El correo electrónico ya está registrado');
            return;
        }
        
        if (clientes.some(cliente => cliente.identificacion === identificacion)) {
            mostrarAlerta(registerAlert, 'El número de identificación ya está registrado');
            return;
        }
        
        const nuevoCliente = new Cliente(nombre, apellido, email, telefono, tipoId, identificacion, direccion, usuario, contrasena, tipoCuenta);
        clientes.push(nuevoCliente);
        
        mostrarAlerta(registerAlert, 'Usuario registrado con éxito. Ahora puede iniciar sesión.', 'success');
        
        // Limpiar campos
        document.getElementById('reg-name').value = '';
        document.getElementById('reg-lastname').value = '';
        document.getElementById('reg-email').value = '';
        document.getElementById('reg-phone').value = '';
        document.getElementById('reg-id-type').value = '';
        document.getElementById('reg-id').value = '';
        document.getElementById('reg-address').value = '';
        document.getElementById('reg-username').value = '';
        document.getElementById('reg-account-type').value = '';
        registerPasswordInput = '';
        updateRegisterPasswordDisplay();
        
        setTimeout(() => {
            registerScreen.classList.remove('active');
            loginScreen.classList.add('active');
        }, 2000);
    });

    // INICIO DE SESIÓN
    loginBtn.addEventListener('click', () => {
        const usuario = document.getElementById('username').value;
        const contrasena = loginPasswordInput;
        
        console.log('Intentando login con:', usuario, contrasena);
        console.log('Clientes disponibles:', clientes);
        
        if (!usuario || !contrasena) {
            mostrarAlerta(loginAlert, 'Usuario y contraseña son obligatorios');
            return;
        }
        
        if (contrasena.length !== 4 || !/^\d+$/.test(contrasena)) {
            mostrarAlerta(loginAlert, 'La clave debe tener exactamente 4 dígitos numéricos');
            return;
        }
        
        if (intentosLogin >= 3) {
            mostrarAlerta(loginAlert, 'Demasiados intentos fallidos. Intente más tarde.');
            return;
        }
        
        const cliente = clientes.find(c => c.usuario === usuario && c.contrasena === contrasena);
        console.log('Cliente encontrado:', cliente);
        
        if (cliente) {
            clienteActual = cliente;
            intentosLogin = 0;
            
            // Actualizar información en pantalla de transacciones
            clientName.textContent = `${cliente.nombre} ${cliente.apellido}`;
            accountNumber.textContent = cliente.cuenta.numeroCuenta;
            accountType.textContent = cliente.cuenta.tipo;
            accountBalance.textContent = cliente.cuenta.consultarSaldo().toLocaleString();
            
            // Actualizar información adicional de la cuenta
            if (cliente.cuenta instanceof CuentaCorriente) {
                transferLimit.textContent = `$${cliente.cuenta.limiteTransferencia.toLocaleString()}`;
            } else {
                transferLimit.textContent = 'Sin límite';
            }
            
            accountStatus.textContent = 'Activa';
            
            // Mostrar menú de perfil
            profileMenu.style.display = 'block';
            
            // Actualizar información rápida en el menú
            document.getElementById('quick-account-number').textContent = cliente.cuenta.numeroCuenta;
            document.getElementById('quick-account-type').textContent = cliente.cuenta.tipo;
            
            // Actualizar nombre en el header del menú de perfil
            const headerUsername = document.getElementById('headerUsername');
            if (headerUsername) {
                headerUsername.textContent = cliente.usuario;
            }
            
            // Inicializar menú de perfil
            inicializarMenuPerfil();
            
            // Ir a la pantalla de transacciones
            loginScreen.classList.remove('active');
            transactionScreen.classList.add('active');
            
            // Limpiar campos
            document.getElementById('username').value = '';
            loginPasswordInput = '';
            updateLoginPasswordDisplay();
            
            console.log('Login exitoso');
        } else {
            intentosLogin++;
            mostrarAlerta(loginAlert, `Credenciales incorrectas. Intentos restantes: ${3 - intentosLogin}`);
            console.log('Login fallido');
        }
    });

    // Cerrar sesión
    logoutBtn.addEventListener('click', () => {
        clienteActual = null;
        transactionScreen.classList.remove('active');
        loginScreen.classList.add('active');
        operationSection.style.display = 'none';
        configSection.style.display = 'none';
        
        // Ocultar menú de perfil
        profileMenu.style.display = 'none';
    });

    // Funcionalidades de transacciones
    depositBtn.addEventListener('click', () => {
        operationSection.style.display = 'block';
        configSection.style.display = 'none';
        depositSection.style.display = 'block';
        withdrawSection.style.display = 'none';
        transferSection.style.display = 'none';
        movementsSection.style.display = 'none';
    });

    withdrawBtn.addEventListener('click', () => {
        operationSection.style.display = 'block';
        configSection.style.display = 'none';
        depositSection.style.display = 'none';
        withdrawSection.style.display = 'block';
        transferSection.style.display = 'none';
        movementsSection.style.display = 'none';
    });

    transferBtn.addEventListener('click', () => {
        operationSection.style.display = 'block';
        configSection.style.display = 'none';
        depositSection.style.display = 'none';
        withdrawSection.style.display = 'none';
        transferSection.style.display = 'block';
        movementsSection.style.display = 'none';
    });

    movementsBtn.addEventListener('click', () => {
        operationSection.style.display = 'block';
        configSection.style.display = 'none';
        depositSection.style.display = 'none';
        withdrawSection.style.display = 'none';
        transferSection.style.display = 'none';
        movementsSection.style.display = 'block';
        
        // Cargar movimientos
        const movimientos = clienteActual.consultarMovimientos();
        movementsList.innerHTML = '';
        
        if (movimientos.length === 0) {
            movementsList.innerHTML = '<p>No hay movimientos registrados</p>';
        } else {
            movimientos.forEach(mov => {
                const movimientoItem = document.createElement('div');
                movimientoItem.className = 'transaction-item';
                movimientoItem.innerHTML = `
                    <div>
                        <p><strong>${mov.tipo}</strong> - ${mov.fecha}</p>
                    </div>
                    <div>
                        <p>Monto: $${Math.abs(mov.monto).toLocaleString()}</p>
                        <p>Saldo: $${mov.saldo.toLocaleString()}</p>
                    </div>
                `;
                movementsList.appendChild(movimientoItem);
            });
        }
    });

    balanceBtn.addEventListener('click', () => {
        const saldo = clienteActual.consultarSaldo();
        let mensaje = `Su saldo actual es: $${saldo.toLocaleString()}`;
        
        if (clienteActual.cuenta instanceof CuentaCorriente) {
            mensaje += `. Límite de transferencia: $${clienteActual.cuenta.limiteTransferencia.toLocaleString()}`;
        } else {
            mensaje += `. Transferencias: Sin límite`;
        }
        
        mostrarAlerta(transactionAlert, mensaje, 'success');
    });

    backToMenu.addEventListener('click', () => {
        operationSection.style.display = 'none';
    });

    backToMenuFromConfig.addEventListener('click', () => {
        configSection.style.display = 'none';
        operationSection.style.display = 'none';
        
        // Limpiar campos de configuración
        document.querySelectorAll('.config-subsection').forEach(subsection => {
            subsection.classList.remove('active');
        });
        document.getElementById('current-password').value = '';
        document.getElementById('new-password').value = '';
        document.getElementById('confirm-password').value = '';
        document.getElementById('new-email').value = '';
        document.getElementById('new-username').value = '';
        document.getElementById('new-phone').value = '';
        document.getElementById('new-address').value = '';
    });

    // Confirmar depósito
    confirmDeposit.addEventListener('click', () => {
        const monto = parseFloat(document.getElementById('deposit-amount').value);
        
        if (!monto || monto <= 0) {
            mostrarAlerta(transactionAlert, 'Ingrese un monto válido');
            return;
        }
        
        if (clienteActual.realizarDeposito(monto)) {
            mostrarAlerta(transactionAlert, `Depósito de $${monto.toLocaleString()} realizado con éxito`, 'success');
            accountBalance.textContent = clienteActual.consultarSaldo().toLocaleString();
            document.getElementById('deposit-amount').value = '';
        } else {
            mostrarAlerta(transactionAlert, 'Error al realizar el depósito');
        }
    });

    // Confirmar retiro
    confirmWithdraw.addEventListener('click', () => {
        const monto = parseFloat(document.getElementById('withdraw-amount').value);
        
        if (!monto || monto <= 0) {
            mostrarAlerta(transactionAlert, 'Ingrese un monto válido');
            return;
        }
        
        if (clienteActual.realizarRetiro(monto)) {
            mostrarAlerta(transactionAlert, `Retiro de $${monto.toLocaleString()} realizado con éxito`, 'success');
            accountBalance.textContent = clienteActual.consultarSaldo().toLocaleString();
            document.getElementById('withdraw-amount').value = '';
        } else {
            mostrarAlerta(transactionAlert, 'Fondos insuficientes');
        }
    });

    // Confirmar transferencia
    confirmTransfer.addEventListener('click', () => {
        const cuentaDestino = document.getElementById('transfer-account').value;
        const monto = parseFloat(document.getElementById('transfer-amount').value);
        
        if (!cuentaDestino) {
            mostrarAlerta(transactionAlert, 'Ingrese el número de cuenta destino');
            return;
        }
        
        if (!monto || monto <= 0) {
            mostrarAlerta(transactionAlert, 'Ingrese un monto válido');
            return;
        }
        
        // Validar límite de transferencia para cuentas CORRIENTES (500,000)
        if (clienteActual.cuenta instanceof CuentaCorriente && monto > clienteActual.cuenta.limiteTransferencia) {
            mostrarAlerta(transactionAlert, `Las cuentas corrientes no pueden transferir más de $${clienteActual.cuenta.limiteTransferencia.toLocaleString()}`);
            return;
        }
        
        let cuentaDestinoEncontrada = null;
        let clienteDestino = null;
        
        for (const cliente of clientes) {
            if (cliente.cuenta.numeroCuenta === cuentaDestino) {
                cuentaDestinoEncontrada = cliente.cuenta;
                clienteDestino = cliente;
                break;
            }
        }
        
        if (!cuentaDestinoEncontrada) {
            mostrarAlerta(transactionAlert, 'Cuenta destino no encontrada');
            return;
        }
        
        if (clienteActual.cuenta.numeroCuenta === cuentaDestino) {
            mostrarAlerta(transactionAlert, 'No puede transferir a su propia cuenta');
            return;
        }
        
        if (clienteActual.realizarRetiro(monto)) {
            cuentaDestinoEncontrada.realizarDeposito(monto);
            
            mostrarAlerta(transactionAlert, `Transferencia de $${monto.toLocaleString()} a la cuenta ${cuentaDestino} realizada con éxito`, 'success');
            accountBalance.textContent = clienteActual.consultarSaldo().toLocaleString();
            
            document.getElementById('transfer-account').value = '';
            document.getElementById('transfer-amount').value = '';
        } else {
            mostrarAlerta(transactionAlert, 'Fondos insuficientes para realizar la transferencia');
        }
    });

    // Configuración (cambiar clave, email, usuario, teléfono, dirección)
    confirmPasswordChange.addEventListener('click', () => {
        const currentPassword = document.getElementById('current-password').value;
        const newPassword = document.getElementById('new-password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        
        if (!currentPassword || !newPassword || !confirmPassword) {
            mostrarAlerta(transactionAlert, 'Todos los campos son obligatorios');
            return;
        }
        
        if (newPassword.length !== 4 || !/^\d+$/.test(newPassword)) {
            mostrarAlerta(transactionAlert, 'La nueva clave debe tener exactamente 4 dígitos numéricos');
            return;
        }
        
        if (newPassword !== confirmPassword) {
            mostrarAlerta(transactionAlert, 'Las claves nuevas no coinciden');
            return;
        }
        
        if (!clienteActual.validarClave(currentPassword)) {
            mostrarAlerta(transactionAlert, 'La clave actual es incorrecta');
            return;
        }
        
        clienteActual.cambiarClave(newPassword);
        mostrarAlerta(transactionAlert, 'Clave cambiada con éxito', 'success');
        
        document.getElementById('current-password').value = '';
        document.getElementById('new-password').value = '';
        document.getElementById('confirm-password').value = '';
    });

    confirmEmailChange.addEventListener('click', () => {
        const newEmail = document.getElementById('new-email').value;
        
        if (!newEmail) {
            mostrarAlerta(transactionAlert, 'Ingrese un correo electrónico válido');
            return;
        }
        
        if (clientes.some(cliente => cliente.email === newEmail && cliente !== clienteActual)) {
            mostrarAlerta(transactionAlert, 'El correo electrónico ya está en uso');
            return;
        }
        
        clienteActual.email = newEmail;
        mostrarAlerta(transactionAlert, 'Correo electrónico cambiado con éxito', 'success');
        
        document.getElementById('new-email').value = '';
    });

    confirmUsernameChange.addEventListener('click', () => {
        const newUsername = document.getElementById('new-username').value;
        
        if (!newUsername) {
            mostrarAlerta(transactionAlert, 'Ingrese un nombre de usuario válido');
            return;
        }
        
        if (clientes.some(cliente => cliente.usuario === newUsername && cliente !== clienteActual)) {
            mostrarAlerta(transactionAlert, 'El nombre de usuario ya está en uso');
            return;
        }
        
        clienteActual.usuario = newUsername;
        
        // Actualizar también en el header del menú de perfil
        const headerUsername = document.getElementById('headerUsername');
        if (headerUsername) {
            headerUsername.textContent = newUsername;
        }
        
        mostrarAlerta(transactionAlert, 'Nombre de usuario cambiado con éxito', 'success');
        
        document.getElementById('new-username').value = '';
    });

    confirmPhoneChange.addEventListener('click', () => {
        const newPhone = document.getElementById('new-phone').value;
        
        if (!newPhone) {
            mostrarAlerta(transactionAlert, 'Ingrese un número de teléfono válido');
            return;
        }
        
        clienteActual.telefono = newPhone;
        mostrarAlerta(transactionAlert, 'Teléfono actualizado con éxito', 'success');
        
        document.getElementById('new-phone').value = '';
    });

    confirmAddressChange.addEventListener('click', () => {
        const newAddress = document.getElementById('new-address').value;
        
        if (!newAddress) {
            mostrarAlerta(transactionAlert, 'Ingrese una dirección válida');
            return;
        }
        
        clienteActual.direccion = newAddress;
        mostrarAlerta(transactionAlert, 'Dirección actualizada con éxito', 'success');
        
        document.getElementById('new-address').value = '';
    });
}

// Funcionalidad del menú de perfil
function inicializarMenuPerfil() {
    const menuToggle = document.getElementById('menuToggle');
    const dropdownMenu = document.getElementById('dropdownMenu');
    const userInfo = document.getElementById('userInfo');
    const configSection = document.getElementById('config-section');
    const operationSection = document.getElementById('operation-section');

    // Alternar menú desplegable
    if (menuToggle && dropdownMenu) {
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            dropdownMenu.classList.toggle('active');
            
            // Animación del icono de menú
            const spans = menuToggle.querySelectorAll('span');
            if (dropdownMenu.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Cerrar menú al hacer clic fuera
        document.addEventListener('click', function(e) {
            if (!userInfo.contains(e.target) && !dropdownMenu.contains(e.target)) {
                dropdownMenu.classList.remove('active');
                
                // Restablecer animación del icono
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });

        // Funciones de los Elementos del menú de configuración
        document.getElementById('menu-change-password').addEventListener('click', function() {
            dropdownMenu.classList.remove('active');
            operationSection.style.display = 'none';
            configSection.style.display = 'block';
            document.getElementById('config-title').textContent = 'Cambiar Clave';
            
            // Cambiar clave
            document.querySelectorAll('.config-subsection').forEach(subsection => {
                subsection.classList.remove('active');
            });
            document.getElementById('change-password-section').classList.add('active');
        });

        document.getElementById('menu-change-email').addEventListener('click', function() {
            dropdownMenu.classList.remove('active');
            operationSection.style.display = 'none';
            configSection.style.display = 'block';
            document.getElementById('config-title').textContent = 'Cambiar Correo';
            
            document.querySelectorAll('.config-subsection').forEach(subsection => {
                subsection.classList.remove('active');
            });
            document.getElementById('change-email-section').classList.add('active');
        });

        document.getElementById('menu-change-username').addEventListener('click', function() {
            dropdownMenu.classList.remove('active');
            operationSection.style.display = 'none';
            configSection.style.display = 'block';
            document.getElementById('config-title').textContent = 'Cambiar Usuario';
            
            document.querySelectorAll('.config-subsection').forEach(subsection => {
                subsection.classList.remove('active');
            });
            document.getElementById('change-username-section').classList.add('active');
        });

        document.getElementById('menu-change-phone').addEventListener('click', function() {
            dropdownMenu.classList.remove('active');
            operationSection.style.display = 'none';
            configSection.style.display = 'block';
            document.getElementById('config-title').textContent = 'Actualizar Teléfono';
            
            document.querySelectorAll('.config-subsection').forEach(subsection => {
                subsection.classList.remove('active');
            });
            document.getElementById('change-phone-section').classList.add('active');
        });

        document.getElementById('menu-change-address').addEventListener('click', function() {
            dropdownMenu.classList.remove('active');
            operationSection.style.display = 'none';
            configSection.style.display = 'block';
            document.getElementById('config-title').textContent = 'Actualizar Dirección';
            
            document.querySelectorAll('.config-subsection').forEach(subsection => {
                subsection.classList.remove('active');
            });
            document.getElementById('change-address-section').classList.add('active');
        });
    }
}
