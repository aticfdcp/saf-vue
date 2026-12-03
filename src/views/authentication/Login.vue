<template>
  <div class="bg-body-tertiary min-vh-100 d-flex flex-row align-items-center">
    <CContainer>
      <CRow class="justify-content-center">
        <CCol :md="8" :lg="6" :xl="5">
          <div class="d-flex flex-column gap-4">
            <div class="text-center">
              <h1 class="display-3 fw-bold text-primary mb-2">
                Saf Digital
              </h1>
            </div>
            <CCard class="p-4">
              <CCardBody class="d-flex flex-column gap-4">
                <h2 class="h5 text-center mb-0">Iniciar Sesion</h2>

                <CForm class="row gy-3" @submit.prevent="onSubmit">
                  <CCol :xs="12">
                    <CFormLabel for="email">Correo</CFormLabel>
                    <CFormInput id="email" v-model="loginRequest.username" type="email" placeholder="your@email.com" autocomplete="email" />
                  </CCol>
                  <CCol :xs="12">
                    <div class="d-flex justify-content-between">
                      <CFormLabel for="password">Password</CFormLabel>
                      
                    </div>
                    <CInputGroup>
                      <CFormInput id="password" v-model="loginRequest.password" type="password" placeholder="Your password"
                        autocomplete="current-password" />
                      <CInputGroupText>
                        <CTooltip content="Show password">
                          <template #toggler="{ id, on }">
                            <CButton type="button" color="link" class="p-0 link-secondary" aria-label="Show password"
                              :aria-describedby="id" v-on="on">
                              <CIcon :icon="eye" size="sm" />
                            </CButton>
                          </template>
                        </CTooltip>
                      </CInputGroupText>
                    </CInputGroup>
                  </CCol>
                  <!-- ERROR -->
                  <p v-if="errors" class="text-danger text-center">
                    {{ errors }}
                  </p>
                  <CCol :xs="12">
                    <CButton color="primary" type="submit" class="w-100"> Ingresar </CButton>
                  </CCol>
                </CForm>
                <div class="position-relative">
                  <hr />
                  <div
                    class="position-absolute top-50 start-50 translate-middle bg-body px-2 text-body-tertiary text-uppercase small">
                    or
                  </div>
                </div>
                <CRow>
                  <CCol>
                    <CButton type="button" variant="outline" class="w-100">
                      <CIcon :icon="google" class="me-1" />
                      Login with Google
                    </CButton>
                  </CCol>
                  <CCol>
                    <CButton type="button" variant="outline" class="w-100">
                      <CIcon :icon="apple" class="me-1" />
                      Login with Apple
                    </CButton>
                  </CCol>
                </CRow>
              </CCardBody>
            </CCard>
          </div>
        </CCol>
      </CRow>
    </CContainer>
  </div>
</template>

<script setup>
import { useRouter  } from 'vue-router'
import { ref,reactive } from 'vue'

import { apple } from '@/assets/brand/apple'
import { google } from '@/assets/brand/google'
import { logo } from '@/assets/brand/logo'
import { eye } from '@/assets/icons/eye'

import { useAuth } from '@/composables/useAuth'
import { useAlert } from '@/composables/useAlert'

const router = useRouter()
const { login, loading } = useAuth()
const { error } = useAlert()

const errors = ref(null)

const loginRequest = reactive({
  username: '',
  password: ''
})

// ============================================================================
// 5. FUNCIONES DE NAVEGACIÓN
// ============================================================================
const onSubmit = async () => {
  
  errors.value = null // limpiar error previo

  const resultLogin = await login(loginRequest)
  console.log(resultLogin)
  
  if (resultLogin.correo !== "0") {
    router.push({ name: 'Dashboard' })
  } else {
    errors.value = 'Usuario o contraseña incorrectos'
    if (resultLogin.nombre != "El Usuario NO Existe") {
      if (resultLogin.intentos < 3)
        await error('Error!!!', 'Los datos Ingresados son Incorrectos, verifique e intente Nuevamente, o comuníquese con el administrador.', '<a href="#">Porque pasa esto?</a>')
      else
        await error('Demasiados intentos!!!!', 'Comuníquese con el administrador.', '<a href="#">Porque pasa esto?</a>')
    }
    else 
      await error(resultLogin.nombre+'!!!!', 'Comuníquese con el administrador.', '<a href="#">Porque pasa esto?</a>')

    location.reload()
  }
}
// ============================================================================
// 6. CICLO DE VIDA DEL COMPONENTE
// ============================================================================

// ============================================================================
// 7. CONFIGURACIÓN VISUAL
// ============================================================================

</script>