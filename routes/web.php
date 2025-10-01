<?php

use App\Http\Controllers\CustomerController;
use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CotizacionController;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

//1.Agrupamos las rutas par que todas contengan el dashboard
Route::prefix('dashboard')->middleware('auth')->group(function(){
    Route::get('customers',[CustomerController::class,'index'])->name('customer.index');
    Route::get('customers/create',[CustomerController::class,'create'])->name('customer.create');
    Route::post('customers',[CustomerController::class, 'store'])->name('customer.store');
    Route::get('customers/{customer}/edit',[CustomerController::class, 'edit'])->name('customer.edit');
    Route::put('customers/{customer}', [CustomerController::class,'update'])->name('customer.update');
//Eliminado permantente/debemos aplicar el elimnado lógico
    Route::delete('customer/{customer}',[CustomerController::class, 'destroy'])->name('customer.destroy');

    Route::get('cotizaciones', [CotizacionController::class, 'index'])->name('cotizaciones.index');
    Route::get('cotizaciones/create', [CotizacionController::class, 'create'])->name('cotizaciones.create');
    Route::post('cotizaciones', [CotizacionController::class, 'store'])->name('cotizaciones.store');
    Route::get('cotizaciones/{id}', [CotizacionController::class, 'show'])->name('cotizaciones.show');
    Route::get('cotizaciones/{id}/edit', [CotizacionController::class, 'edit'])->name('cotizaciones.edit');
    Route::put('cotizaciones/{id}', [CotizacionController::class, 'update'])->name('cotizaciones.update');
    Route::delete('cotizaciones/{id}', [CotizacionController::class, 'destroy'])->name('cotizaciones.destroy');
    Route::get('cotizaciones/{id}/pdf', [CotizacionController::class, 'generarPDF'])->name('cotizaciones.pdf');
});

require __DIR__.'/auth.php';
