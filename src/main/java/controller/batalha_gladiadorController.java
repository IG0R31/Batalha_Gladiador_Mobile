package controller;

import model.Gladiador;
import model.Usuario;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import service.UsuarioService;
import service.GladiadorService;
import java.util.List;
import org.springframework.http.ResponseEntity;
import jakarta.validation.Valid;
import java.util.Map;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.Validator;
import jakarta.validation.ConstraintViolation;
import java.util.Set;

import jakarta.servlet.http.HttpSession;



@RestController
@RequestMapping("/api/usuarios")
public class batalha_gladiadorController {

    private static final String AVATAR_USUARIO = Gladiador.PASTA_IMAGENS + Gladiador.IMAGENS[3];

    private final UsuarioService usuarioservice;
    private final GladiadorService gladiadorservice;
    private final Validator validator;

    public batalha_gladiadorController(UsuarioService usuarioservice, GladiadorService gladiadorservice,Validator validator){
        this.usuarioservice = usuarioservice;
        this.gladiadorservice = gladiadorservice;
        this.validator = validator;
    }

    private List<String> imagensPersonagens(){
        List<String> imagens = new java.util.ArrayList<>();
        for (String img : Gladiador.IMAGENS) imagens.add(Gladiador.PASTA_IMAGENS + img);
        return imagens;
    }

/* Métodos não obrigatórios para versão Mobile
    //  // ---------- Login / Redirecionamento direto ----------
    @GetMapping("/")
    public String redirect(){
        return "redirect:/login";
    }
    // ---------- Login / Cadastro ----------

    @GetMapping("/login")
    public String login(){
        return "log_in"; // templates/log_in.html
    }
*/

    @PostMapping("/login")
    public ResponseEntity<?> entrar(@RequestBody Map<String, String> dados, HttpSession session){

        String email = dados.get("email");
        String senha = dados.get("senha");

        if(email == null || email.isBlank() || senha == null || senha.isBlank()){
            return ResponseEntity.badRequest().body(
                    Map.of("mensagem", "E-mail e senha são obrigatórios.")
            );
        }

        try {
            Usuario usuario = usuarioservice.autenticar(email, senha);
            session.setAttribute("usuarioId", usuario.getId());

            return ResponseEntity.ok(Map.of(
                    "mensagem", "Login realizado com sucesso.",
                    "id", usuario.getId(),
                    "nome", usuario.getNome(),
                    "email", usuario.getEmail(),
                    "creditos", usuario.getCreditos()
            ));

        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(401).body(
                    Map.of("mensagem", "E-mail ou senha inválidos.")
            );
        }
    }

    @PostMapping("/cadastro")
    public ResponseEntity<?> salvarUsuario(
            @Valid @RequestBody Usuario usuario,
            HttpSession session){

        try {
            Usuario salvo = usuarioservice.criarUsuario(usuario);
            session.setAttribute("usuarioId", salvo.getId());

            return ResponseEntity.status(201).body(Map.of(
                    "mensagem", "Usuário cadastrado com sucesso.",
                    "id", salvo.getId(),
                    "nome", salvo.getNome(),
                    "email", salvo.getEmail(),
                    "creditos", salvo.getCreditos()
            ));

        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(
                    Map.of("mensagem", e.getMessage())
            );
        }
    }

    @PostMapping("/logout")
    public ResponseEntity<?> sair(HttpSession session){
        session.invalidate();

        return ResponseEntity.ok(
                Map.of("mensagem", "Logout realizado com sucesso.")
        );
    }
    // ---------- Arena (tela principal) ----------

    @GetMapping("/principal")
    public ResponseEntity<?> principal(HttpSession session){
        if (!logado(session)){
            return ResponseEntity.status(401).body(
                    Map.of("mensagem", "Usuário não autenticado.")
            );
        }

        Usuario usuario = usuarioservice.buscarUsuario(idDaSessao(session));

        return ResponseEntity.ok(Map.of(
                "usuario", Map.of(
                        "id", usuario.getId(),
                        "nome", usuario.getNome(),
                        "creditos", usuario.getCreditos()
                ),
                "destaques", gladiadorservice.ranking().stream().limit(3)
                        .map(g -> Map.of(
                                "id", g.getId(),
                                "nome", g.getNome(),
                                "tier", g.getTier(),
                                "imagem", g.getImagem(),
                                "batalhasVencidas", g.getBatalhasVencidas()
                        )).toList()
        ));
    }
    // ---------- Batalha ----------

    @GetMapping("/batalha")
    public ResponseEntity<?> batalha(HttpSession session){

        if (!logado(session)){
            return ResponseEntity.status(401).body(
                    Map.of("mensagem", "Usuário não autenticado.")
            );
        }

        Long usuarioId = idDaSessao(session);

        return ResponseEntity.ok(Map.of(
                "meusGladiadores", gladiadorservice.listarVivosDoUsuario(usuarioId)
                        .stream().map(g -> Map.of(
                                "id", g.getId(),
                                "nome", g.getNome(),
                                "tier", g.getTier(),
                                "imagem", g.getImagem(),
                                "atributos", g.getAtributos()
                        )).toList(),

                "adversarios", gladiadorservice.listarAdversariosVivos(usuarioId)
                        .stream().map(g -> Map.of(
                                "id", g.getId(),
                                "nome", g.getNome(),
                                "tier", g.getTier(),
                                "imagem", g.getImagem(),
                                "atributos", g.getAtributos(),
                                "usuario", Map.of(
                                        "id", g.getUsuario().getId(),
                                        "nome", g.getUsuario().getNome()
                                )
                        )).toList()
        ));
    }

    @PostMapping("/batalha")
    public ResponseEntity<?> lutar(@RequestParam Long gladiadorA,
                                   @RequestParam Long gladiadorB,
                                   HttpSession session){

        if (!logado(session)){
            return ResponseEntity.status(401).body(
                    Map.of("mensagem", "Usuário não autenticado.")
            );
        }

        Long usuarioId = idDaSessao(session);

        try {
            Gladiador vencedor = gladiadorservice.batalhar(
                    usuarioId, gladiadorA, gladiadorB
            );

            return ResponseEntity.ok(Map.of(
                    "mensagem", "Batalha realizada com sucesso.",
                    "vencedor", Map.of(
                            "id", vencedor.getId(),
                            "nome", vencedor.getNome(),
                            "imagem", vencedor.getImagem(),
                            "tier", vencedor.getTier(),
                            "batalhasVencidas", vencedor.getBatalhasVencidas()
                    )
            ));

        } catch (IllegalArgumentException e){
            return ResponseEntity.badRequest().body(
                    Map.of("mensagem", e.getMessage())
            );
        }
    }
    // ---------- Ranking ----------

    @GetMapping("/ranking")
    public ResponseEntity<?> ranking(
            @RequestParam(defaultValue = "vitorias") String atributo,
            @RequestParam(defaultValue = "desc") String ordem,
            HttpSession session){

        if (!logado(session)){
            return ResponseEntity.status(401).body(
                    Map.of("mensagem", "Usuário não autenticado.")
            );
        }

        try {
            return ResponseEntity.ok(
                    gladiadorservice.ranking(atributo, ordem)
                            .stream().map(g -> Map.of(
                                    "id", g.getId(),
                                    "nome", g.getNome(),
                                    "tier", g.getTier(),
                                    "status", g.getStatus(),
                                    "imagem", g.getImagem(),
                                    "atributos", g.getAtributos(),
                                    "batalhasVencidas", g.getBatalhasVencidas()
                            )).toList()
            );

        } catch (IllegalArgumentException e){
            return ResponseEntity.badRequest().body(
                    Map.of("mensagem", e.getMessage())
            );
        }
    }

    // ---------- Usuário ----------

    @GetMapping("/usuario/{id}")
    public ResponseEntity<?> resumoUsuario(@PathVariable Long id,
                                           HttpSession session){

        if (!logado(session)){
            return ResponseEntity.status(401).body(
                    Map.of("mensagem", "Usuário não autenticado.")
            );
        }

        Usuario usuario = usuarioservice.buscarUsuario(id);

        Map<String, Object> dadosUsuario = new java.util.HashMap<>();

        dadosUsuario.put("id", usuario.getId());
        dadosUsuario.put("nome", usuario.getNome());

        if (id.equals(idDaSessao(session))){
            dadosUsuario.put("creditos", usuario.getCreditos());
        }

        return ResponseEntity.ok(Map.of(
                "usuario", dadosUsuario,
                "proprioPerfil", id.equals(idDaSessao(session)),
                "gladiadores", gladiadorservice.listarGladiadores(id)
                        .stream().map(g -> Map.of(
                                "id", g.getId(),
                                "nome", g.getNome(),
                                "tier", g.getTier(),
                                "status", g.getStatus(),
                                "imagem", g.getImagem(),
                                "atributos", g.getAtributos(),
                                "batalhasVencidas", g.getBatalhasVencidas()
                        )).toList(),
                "avatar", AVATAR_USUARIO
        ));
    }
    // ---------- Gladiador ----------

    @GetMapping("/usuario/{usuarioId}/gladiador/novo")
    public ResponseEntity<?> novoGladiador(@PathVariable Long usuarioId,
                                           HttpSession session){

        if (!logado(session)){
            return ResponseEntity.status(401).body(
                    Map.of("mensagem", "Usuário não autenticado.")
            );
        }

        if (!usuarioId.equals(idDaSessao(session))){
            return ResponseEntity.status(403).body(
                    Map.of("mensagem", "Acesso não autorizado.")
            );
        }

        Usuario usuario = usuarioservice.buscarUsuario(usuarioId);

        return ResponseEntity.ok(Map.of(
                "usuarioId", usuarioId,
                "creditos", usuario.getCreditos(),
                "tiers", Gladiador.Tier.values(),
                "valores", gladiadorservice.valoresPorTier(),
                "imagens", imagensPersonagens(),
                "avatar", AVATAR_USUARIO
        ));
    }

    @PostMapping("/usuario/{usuarioId}/gladiador/salvar")
    public ResponseEntity<?> salvarGladiador(
            @PathVariable Long usuarioId,
            @RequestBody Gladiador gladiador,
            HttpSession session){

        if (!logado(session)){
            return ResponseEntity.status(401).body(
                    Map.of("mensagem", "Usuário não autenticado.")
            );
        }

        if (!usuarioId.equals(idDaSessao(session))){
            return ResponseEntity.status(403).body(
                    Map.of("mensagem", "Acesso não autorizado.")
            );
        }

        try {

            validarGladiador(gladiador);

            Gladiador novo = new Gladiador();

            novo.setNome(gladiador.getNome());
            novo.setDescricao(gladiador.getDescricao());
            novo.setTier(gladiador.getTier());

            gladiadorservice.criarGladiador(usuarioId, novo);

            return ResponseEntity.status(201).body(
                    Map.of("mensagem", "Gladiador criado com sucesso.")
            );

        } catch (IllegalArgumentException e){
            return ResponseEntity.badRequest().body(
                    Map.of("mensagem", e.getMessage())
            );
        }
    }

    @GetMapping("/gladiador/{id}")
    public ResponseEntity<?> detalheGladiador(@PathVariable Long id,
                                              HttpSession session){

        if (!logado(session)){
            return ResponseEntity.status(401).body(
                    Map.of("mensagem", "Usuário não autenticado.")
            );
        }

        try {
            Gladiador gladiador = gladiadorservice.pesquisarGladiador(id);

            return ResponseEntity.ok(Map.ofEntries(
                    Map.entry("id", gladiador.getId()),
                    Map.entry("nome", gladiador.getNome()),
                    Map.entry("descricao", gladiador.getDescricao() == null ? "" : gladiador.getDescricao()),
                    Map.entry("tier", gladiador.getTier()),
                    Map.entry("status", gladiador.getStatus()),
                    Map.entry("imagem", gladiador.getImagem()),
                    Map.entry("atributos", gladiador.getAtributos()),
                    Map.entry("batalhasVencidas", gladiador.getBatalhasVencidas()),
                    Map.entry("usuarioId", gladiador.getUsuario().getId()),
                    Map.entry("proprietario", gladiador.getUsuario().getId().equals(idDaSessao(session))),
                    Map.entry("usuario", Map.of(
                            "id", gladiador.getUsuario().getId(),
                            "nome", gladiador.getUsuario().getNome()
                    ))
            ));

        } catch (IllegalArgumentException e){
            return ResponseEntity.status(404).body(
                    Map.of("mensagem", e.getMessage())
            );
        }
    }

    @PatchMapping("/gladiador/{id}/descricao")
    public ResponseEntity<?> atualizarDescricao(
            @PathVariable Long id,
            @RequestParam String descricao,
            HttpSession session){

        if (!logado(session)){
            return ResponseEntity.status(401).body(
                    Map.of("mensagem", "Usuário não autenticado.")
            );
        }

        if (!ehDoUsuarioLogado(id, session)){
            return ResponseEntity.status(403).body(
                    Map.of("mensagem", "Acesso não autorizado.")
            );
        }

        try {

            Set<ConstraintViolation<Gladiador>> erros =
                    validator.validateValue(Gladiador.class, "descricao", descricao);

            if (!erros.isEmpty()){
                throw new IllegalArgumentException(
                        erros.iterator().next().getMessage()
                );
            }

            gladiadorservice.atualizarDescricao(
                    idDaSessao(session), id, descricao
            );

            return ResponseEntity.ok(
                    Map.of("mensagem", "Descrição atualizada com sucesso.")
            );

        } catch (IllegalArgumentException e){
            return ResponseEntity.badRequest().body(
                    Map.of("mensagem", e.getMessage())
            );
        }
    }

    @DeleteMapping("/gladiador/{id}")
    public ResponseEntity<?> deletarGladiador(
            @PathVariable Long id,
            HttpSession session){

        if (!logado(session)){
            return ResponseEntity.status(401).body(
                    Map.of("mensagem", "Usuário não autenticado.")
            );
        }

        if (!ehDoUsuarioLogado(id, session)){
            return ResponseEntity.status(403).body(
                    Map.of("mensagem", "Acesso não autorizado.")
            );
        }

        try {
            gladiadorservice.deletarGladiador(idDaSessao(session), id);

            return ResponseEntity.ok(
                    Map.of("mensagem", "Gladiador excluído com sucesso.")
            );

        } catch (IllegalArgumentException e){
            return ResponseEntity.badRequest().body(
                    Map.of("mensagem", e.getMessage())
            );
        }
    }

    // ---------- Pesquisa ----------

    //Rota chamada pelas barras de pesquisa: /pesquisar?q=termo
    @GetMapping("/pesquisar")
    public ResponseEntity<?> pesquisar(@RequestParam String q,
                                       HttpSession session){

        if (!logado(session)){
            return ResponseEntity.status(401).body(
                    Map.of("mensagem", "Usuário não autenticado.")
            );
        }

        try {
            return ResponseEntity.ok(
                    gladiadorservice.pesquisarPorNome(q)
                            .stream().map(g -> Map.of(
                                    "id", g.getId(),
                                    "nome", g.getNome(),
                                    "tier", g.getTier(),
                                    "status", g.getStatus(),
                                    "imagem", g.getImagem(),
                                    "atributos", g.getAtributos(),
                                    "batalhasVencidas", g.getBatalhasVencidas()
                            )).toList()
            );

        } catch (IllegalArgumentException e){
            return ResponseEntity.badRequest().body(
                    Map.of("mensagem", e.getMessage())
            );
        }
    }
    // ---------- Auxiliares de sessão ----------

    private boolean logado(HttpSession session){
        return session.getAttribute("usuarioId") != null;
    }

    private Long idDaSessao(HttpSession session){
        return (Long) session.getAttribute("usuarioId");
    }

    //Verifica se o gladiador pertence ao usuário da sessão (bloqueia edição/deleção alheia)
/*
    private boolean ehDoUsuarioLogado(Long gladiadorId, HttpSession session){
        try {
            Gladiador gladiador = gladiadorservice.pesquisarGladiador(gladiadorId);
            return gladiador.getUsuario().getId().equals(idDaSessao(session));
        } catch (IllegalArgumentException e) {
            return false;
        }
    }
*/
    //Versão mais visada para uso com a ApiErrosHandler
    private boolean ehDoUsuarioLogado(Long gladiadorId, HttpSession session){

        Gladiador gladiador = gladiadorservice.pesquisarGladiador(gladiadorId);

        return gladiador.getUsuario().getId().equals(idDaSessao(session));
    }

    //Método auxiliar para validar as infos dos objetos
    private void validarGladiador(Gladiador gladiador){

        String[] propriedades = {"nome", "descricao", "tier"};

        for (String propriedade : propriedades){

            Set<ConstraintViolation<Gladiador>> erros =
                    validator.validateProperty(gladiador, propriedade);

            if (!erros.isEmpty()){
                throw new IllegalArgumentException(
                        erros.iterator().next().getMessage()
                );
            }
        }
    }

}