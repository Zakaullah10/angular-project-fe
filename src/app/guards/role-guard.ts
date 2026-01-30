import { CanActivateFn, ActivatedRouteSnapshot, Router } from '@angular/router';
import { inject } from '@angular/core';
import { Auth } from '../auth/auth';


export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
  const authService = inject(Auth);
  const router = inject(Router);

  const allowedRoles = route.data?.['roles'];
  console.log(allowedRoles);
  const userRole = authService.getUserRole();
console.log("as",userRole);
  if (allowedRoles?.includes(userRole)) {
    return true;
  }

  router.navigate(['/unauthorized']);
  return false;
};



