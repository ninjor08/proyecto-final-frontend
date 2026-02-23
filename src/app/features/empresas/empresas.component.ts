import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Empresa } from '../../models/empresa';
import { EmpresaService } from '../../services/empresa.service';

@Component({
  selector: 'app-empresas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './empresas.component.html',
  styleUrl: './empresas.component.css'
})
export class EmpresasComponent implements OnInit {

  empresas: Empresa[] = [];

  nuevaEmpresa: Empresa = {
    name: '',
    email: '',
    phone: ''
  };

  editando: boolean = false;
  idEditando: string = '';

  constructor(private empresaService: EmpresaService) {}

  ngOnInit(): void {
    this.obtenerEmpresas();
  }

  // GET
  obtenerEmpresas(): void {
    this.empresaService.getEmpresas().subscribe((data) => {

      // limpio la tabla primero
      this.empresas = [];

      // si no hay datos, lista vacía
      if (data == null) {
        return;
      }

      // Realtime Database devuelve un objeto
      for (let idFirebase in data) {

        // valido que exista el registro
        if (data[idFirebase]) {
          const empresa: Empresa = {
            id: idFirebase,
            name: data[idFirebase].name,
            email: data[idFirebase].email,
            phone: data[idFirebase].phone
          };

          this.empresas.push(empresa);
        }

      }
    });
  }

  // BOTÓN PRINCIPAL (Registrar / Actualizar)
  guardarEmpresa(): void {
    if (this.editando === true) {
      this.actualizarEmpresa();
    } else {
      this.crearEmpresa();
    }
  }

  // POST
  crearEmpresa(): void {

    // validación básica
    if (this.nuevaEmpresa.name.trim() === '' ||
        this.nuevaEmpresa.email.trim() === '' ||
        this.nuevaEmpresa.phone.trim() === '') {
      alert('Completa todos los campos');
      return;
    }

    this.empresaService.postEmpresa(this.nuevaEmpresa).subscribe(() => {
      this.obtenerEmpresas();
      this.resetearFormulario();
    });
  }

  // Seleccionar para editar
  seleccionarParaEditar(empresa: Empresa): void {
    this.editando = true;

    if (empresa.id) {
      this.idEditando = empresa.id;
    } else {
      this.idEditando = '';
    }

    this.nuevaEmpresa.name = empresa.name;
    this.nuevaEmpresa.email = empresa.email;
    this.nuevaEmpresa.phone = empresa.phone;
  }

  // PUT
  actualizarEmpresa(): void {
    if (this.idEditando === '') {
      return;
    }

    // validación básica
    if (this.nuevaEmpresa.name.trim() === '' ||
        this.nuevaEmpresa.email.trim() === '' ||
        this.nuevaEmpresa.phone.trim() === '') {
      alert('Completa todos los campos');
      return;
    }

    const empresaActualizada: Empresa = {
      name: this.nuevaEmpresa.name,
      email: this.nuevaEmpresa.email,
      phone: this.nuevaEmpresa.phone
    };

    this.empresaService.putEmpresa(this.idEditando, empresaActualizada).subscribe(() => {
      this.obtenerEmpresas();
      this.resetearFormulario();
    });
  }

  // DELETE
  eliminarEmpresa(id: string): void {
    const respuesta = confirm('¿Deseas eliminar el registro?');

    if (respuesta === true) {
      this.empresaService.deleteEmpresa(id).subscribe(() => {

        const nuevasEmpresas: Empresa[] = [];

        for (let i = 0; i < this.empresas.length; i++) {
          if (this.empresas[i].id !== id) {
            nuevasEmpresas.push(this.empresas[i]);
          }
        }

        this.empresas = nuevasEmpresas;
      });
    }
  }

  // limpiar formulario
  resetearFormulario(): void {
    this.editando = false;
    this.idEditando = '';

    this.nuevaEmpresa.name = '';
    this.nuevaEmpresa.email = '';
    this.nuevaEmpresa.phone = '';
  }
}
