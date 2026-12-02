<template>
  <CDropdown placement="bottom-end" variant="nav-item">
    <CDropdownToggle class="py-0 pe-0" :caret="false">
      <CAvatar src="/usuario.png" size="md" />
    </CDropdownToggle>
    <CDropdownMenu class="pt-0">
      <CDropdownHeader component="h6" class="bg-body-secondary text-body-secondary fw-semibold my-2">
        {{ correo }}
      </CDropdownHeader>
      <CDropdownItem style="cursor: pointer;" @click="profile">
        <CIcon icon="cil-user" /> Perfil Usuario
      </CDropdownItem>
      <CDropdownDivider />
      <CDropdownItem style="cursor: pointer;" @click="confirmLogout">
        <CIcon icon="cil-lock-locked" /> Cerrar Sesion
      </CDropdownItem>
    </CDropdownMenu>
  </CDropdown>
</template>
<script setup>

import { ref } from 'vue'
import { useAuth } from '@/composables/useAuth'
import { useUser } from '@/composables/useUsers'
import Swal from 'sweetalert2'
import { useAuthStore } from '@/stores/authStores'

const auth = useAuthStore()

const correo = ref(auth.correo)


const { logout } = useAuth()
const { goToProfile } = useUser()

const confirmLogout = async () => {
  const result = await Swal.fire({
    title: '¿Desea salir del SAF?',
    icon: 'info',
    showDenyButton: true,
    confirmButtonText: 'Aceptar',
    denyButtonText: 'Cancelar',
  })

  if (result.isConfirmed) {
    logout()
  }
}
const profile = () => {
  goToProfile()
}

</script>
