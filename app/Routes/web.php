<?php /** @var BlitzPHP\Router\RouteCollection $routes */

/**
 * --------------------------------------------------------------------
 * Définition des routes
 * --------------------------------------------------------------------
 */

$routes->get('/info', 'HomeController::info');
$routes->get('/(:any)', 'HomeController::index');
