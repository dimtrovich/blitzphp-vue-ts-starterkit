<?php

namespace App\Controllers\Api;

use BlitzPHP\Controllers\ResourceController;
use BlitzPHP\Exceptions\ValidationException;
use Throwable;

abstract class BaseController extends ResourceController
{
    protected function manageException(Throwable $ex)
    {
        if ($ex instanceof ValidationException) {
            $message = 'Validation failed';
            $errors  = $ex->getErrors()->toArray();
            foreach ($errors as $key => $error) {
                $errors[$key] = array_values($error);
            }

            return $this->respondBadRequest($message, $ex->getCode(), $errors);
        }

        return parent::manageException($ex);
    }
}
