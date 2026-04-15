import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UsersService } from '../../services/users.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {
  currentUser: any = null;
  users: any[] = [];
  loading = false;
  errorMsg = '';

  editingUser: any = null;
  editForm: FormGroup;
  savingEdit = false;

  constructor(
    private authService: AuthService,
    private usersService: UsersService,
    private router: Router,
    private fb: FormBuilder,
    private cdr: ChangeDetectorRef
  ) {
    this.editForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]]
    });
  }

  ngOnInit(): void {
    this.currentUser = this.authService.getUser();
    this.loadUsers();
  }

  loadUsers(): void {
    this.loading = true;
    this.errorMsg = '';

    this.usersService.getAll().subscribe({
      next: (data) => {
        this.users = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.errorMsg = `Error ${err.status}: ${err.error?.message || err.message || 'No se pudo conectar al servidor'}`;
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  openEdit(user: any): void {
    this.editingUser = user;
    this.editForm.setValue({ name: user.name, email: user.email });
  }

  cancelEdit(): void {
    this.editingUser = null;
    this.editForm.reset();
  }

  saveEdit(): void {
    if (this.editForm.invalid) return;
    this.savingEdit = true;

    this.usersService.update(this.editingUser._id, this.editForm.value).subscribe({
      next: () => {
        this.savingEdit = false;
        this.editingUser = null;
        this.loadUsers();
      },
      error: () => {
        this.savingEdit = false;
        this.errorMsg = 'Error al actualizar el usuario';
      }
    });
  }

  deleteUser(id: string): void {
    if (!confirm('¿Seguro que quieres eliminar este usuario?')) return;

    this.usersService.delete(id).subscribe({
      next: () => this.loadUsers(),
      error: () => { this.errorMsg = 'Error al eliminar el usuario'; }
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
