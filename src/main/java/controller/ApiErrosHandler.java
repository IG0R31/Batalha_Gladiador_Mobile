package controller;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.Map;

//Exceções do backend em JSON: "NAO ENCONTRADO" → 404; demais → 400.
@RestControllerAdvice
public class ApiErrosHandler {

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<Map<String, String>> regraDeNegocio(IllegalArgumentException e) {
        String msg = (e.getMessage() == null) ? "" : e.getMessage();
        if (msg.toUpperCase().contains("NAO ENCONTRADO") || msg.toLowerCase().contains("não encontrado")
                || msg.toLowerCase().contains("nao encontrado")) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("mensagem", "Registro não encontrado"));
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of("mensagem", msg));
    }

    //Bean Validation (@NotBlank, @Size, ...) violado
    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> validacao(MethodArgumentNotValidException e) {
        String campo = e.getBindingResult()
                .getFieldErrors()
                .stream()
                .map(f -> f.getField())
                .findFirst()
                .orElse("registro");
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(Map.of("mensagem", "Erro de validação no campo: " + campo));
    }
}
