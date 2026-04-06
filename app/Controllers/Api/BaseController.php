<?php

namespace App\Controllers\Api;

use BlitzPHP\Controllers\ResourceController;
use BlitzPHP\Exceptions\ValidationException;
use Psr\Http\Message\ResponseInterface;
use Throwable;

abstract class BaseController extends ResourceController
{
    protected function handleException(Throwable $ex): ResponseInterface
    {
        if ($ex instanceof ValidationException) {
            $message = 'Validation failed';
            $errors  = $ex->getErrors()->toArray();
            foreach ($errors as $key => $error) {
                $errors[$key] = array_values($error);
            }

            return $this->respondBadRequest($message, $ex->getCode(), $errors);
        }

        return parent::handleException($ex);
    }
}
