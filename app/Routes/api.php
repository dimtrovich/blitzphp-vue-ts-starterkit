<?php

use BlitzPHP\Facades\Route;

Route::prefix('api')->middleware('api')->namespace('App\Controllers\Api')->group(function() {
    
});
