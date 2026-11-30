<template>
  <nav class="navbar navbar-expand-lg navbar-light bg-light">
    <div class="container-fluid">
      <a class="navbar-brand">
        Programación Front End
      </a>
      <div class="collapse navbar-collapse show">
        <ul class="navbar-nav me-auto">
          <li class="nav-item">
            <router-link class="nav-link" to="/">
              Cálculo de calificaciones
            </router-link>
          </li>
          <li class="nav-item">
            <router-link class="nav-link" to="/registro">
              Formulario de Registro
            </router-link>
          </li>
          <li class="nav-item">
            <a class="nav-link disabled">
              En construcción
            </a>
          </li>
        </ul>
        <form class="d-flex">
          <input class="form-control me-2" type="search" placeholder="Search">
          <button class="btn btn-outline-success" type="button">
            Busqueda
          </button>
        </form>
      </div>
    </div>
  </nav>
  <div class="container mt-4">
    <router-view />
  </div>
</template>
