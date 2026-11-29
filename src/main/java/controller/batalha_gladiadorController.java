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

import jakarta.servlet.http.HttpSession;



@RestController
@RequestMapping("/api/usuarios")
public class batalha_gladiadorController {

    private static final String AVATAR_USUARIO = Gladiador.PASTA_IMAGENS + Gladiador.IMAGENS[3];

    private final UsuarioService usuarioservice;
    private final GladiadorService gladiadorservice;

    public batalha_gladiadorController(UsuarioService usuarioservice, GladiadorService gladiadorservice){
        this.usuarioservice = usuarioservice;
        this.gladiadorservice = gladiadorservice;
    }

    private List<String> imagensPersonagens(){
        List<String> imagens = new java.util.ArrayList<>();
        for (String img : Gladiador.IMAGENS) imagens.add(Gladiador.PASTA_IMAGENS + img);
        return imagens;
    }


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
    public String principal(HttpSession session, Model model){
        if (!logado(session)) return "redirect:/login";
        Usuario usuario = usuarioservice.buscarUsuario(idDaSessao(session));
        model.addAttribute("usuario", usuario);
        model.addAttribute("destaques", gladiadorservice.ranking().stream().limit(3).toList());
        return "tela_principal";
    }

    // ---------- Batalha ----------

    @GetMapping("/batalha")
    public String batalha(HttpSession session, Model model){
        if (!logado(session)) return "redirect:/login";
        Long usuarioId = idDaSessao(session);
        model.addAttribute("meusGladiadores", gladiadorservice.listarVivosDoUsuario(usuarioId));
        model.addAttribute("adversarios", gladiadorservice.listarAdversariosVivos(usuarioId));
        return "batalha";
    }

    @PostMapping("/batalha")
    public String lutar(@RequestParam Long gladiadorA, @RequestParam Long gladiadorB, HttpSession session, Model model){
        if (!logado(session)) return "redirect:/login";
        Long usuarioId = idDaSessao(session);
        model.addAttribute("meusGladiadores", gladiadorservice.listarVivosDoUsuario(usuarioId));
        model.addAttribute("adversarios", gladiadorservice.listarAdversariosVivos(usuarioId));
        try {
            model.addAttribute("vencedor", gladiadorservice.batalhar(usuarioId, gladiadorA, gladiadorB));
        } catch (IllegalArgumentException e) {
            model.addAttribute("erro", e.getMessage());
        }
        return "batalha";
    }

    // ---------- Ranking ----------

    @GetMapping("/ranking")
    public String ranking(HttpSession session, Model model){
        if (!logado(session)) return "redirect:/login";
        model.addAttribute("ranking", gladiadorservice.ranking());
        return "ranking";
    }

    // ---------- Usuário ----------

    @GetMapping("/usuario/{id}")
    public String resumoUsuario(@PathVariable Long id, HttpSession session, Model model){
        if (!logado(session)) return "redirect:/login";
        model.addAttribute("usuario", usuarioservice.buscarUsuario(id));
        model.addAttribute("gladiadores", gladiadorservice.listarGladiadores(id));
        model.addAttribute("avatar", AVATAR_USUARIO);
        return "tela_usuario";
    }

    // ---------- Gladiador ----------

    @GetMapping("/usuario/{usuarioId}/gladiador/novo")
    public String novoGladiador(@PathVariable Long usuarioId, HttpSession session, Model model){
        if (!logado(session)) return "redirect:/login";
        model.addAttribute("gladiador", new Gladiador());
        model.addAttribute("usuario", usuarioservice.buscarUsuario(usuarioId));
        model.addAttribute("usuarioId", usuarioId);
        model.addAttribute("tiers", Gladiador.Tier.values());
        model.addAttribute("valores", gladiadorservice.valoresPorTier());
        model.addAttribute("imagens", imagensPersonagens());
        model.addAttribute("avatar", AVATAR_USUARIO);
        return "gladiador/novo";
    }

    @PostMapping("/usuario/{usuarioId}/gladiador/salvar")
    public String salvarGladiador(@PathVariable Long usuarioId, @ModelAttribute Gladiador gladiador, HttpSession session, Model model){
        if (!logado(session)) return "redirect:/login";
        try {
            gladiadorservice.criarGladiador(usuarioId, gladiador);
            return "redirect:/usuario/" + usuarioId;
        } catch (IllegalArgumentException e) {
            //reabre o formulário com os mesmos dados do GET + a mensagem de erro
            model.addAttribute("erro", e.getMessage());
            model.addAttribute("gladiador", gladiador);
            model.addAttribute("usuario", usuarioservice.buscarUsuario(usuarioId));
            model.addAttribute("usuarioId", usuarioId);
            model.addAttribute("tiers", Gladiador.Tier.values());
            model.addAttribute("valores", gladiadorservice.valoresPorTier());
            model.addAttribute("imagens", imagensPersonagens());
            model.addAttribute("avatar", AVATAR_USUARIO);
            return "gladiador/novo";
        }
    }

    @GetMapping("/gladiador/{id}")
    public String detalheGladiador(@PathVariable Long id, HttpSession session, Model model){
        if (!logado(session)) return "redirect:/login";
        Gladiador gladiador = gladiadorservice.pesquisarGladiador(id);
        model.addAttribute("gladiador", gladiador);
        //Gladiador de outro usuário: visualização somente leitura, sem edição/deleção
        if (!gladiador.getUsuario().getId().equals(idDaSessao(session))) return "gladiador/detalhar_outros";
        return "gladiador/detalhe";
    }

    @PostMapping("/gladiador/{id}/descricao")
    public String atualizarDescricao(@PathVariable Long id, @RequestParam Long usuarioId,
                                     @RequestParam String descricao, HttpSession session){
        if (!logado(session) || !ehDoUsuarioLogado(id, session)) return "redirect:/principal";
        gladiadorservice.atualizarDescricao(idDaSessao(session),id, descricao);
        return "redirect:/usuario/" + usuarioId;
    }

    @PostMapping("/gladiador/{id}/deletar")
    public String deletarGladiador(@PathVariable Long id, @RequestParam Long usuarioId, HttpSession session){
        if (!logado(session) || !ehDoUsuarioLogado(id, session)) return "redirect:/principal";
        gladiadorservice.deletarGladiador(idDaSessao(session),id);
        return "redirect:/usuario/" + usuarioId;
    }

    // ---------- Pesquisa ----------

    //Rota chamada pelas barras de pesquisa: /pesquisar?q=termo
    @GetMapping("/pesquisar")
    public String pesquisar(@RequestParam String q, HttpSession session, Model model){
        if (!logado(session)) return "redirect:/login";
        model.addAttribute("termo", q);
        try {
            model.addAttribute("resultados", gladiadorservice.pesquisarPorNome(q));
        } catch (IllegalArgumentException e) {
            model.addAttribute("erro", e.getMessage());
        }
        return "pesquisa";
    }

    // ---------- Auxiliares de sessão ----------

    private boolean logado(HttpSession session){
        return session.getAttribute("usuarioId") != null;
    }

    private Long idDaSessao(HttpSession session){
        return (Long) session.getAttribute("usuarioId");
    }

    //Verifica se o gladiador pertence ao usuário da sessão (bloqueia edição/deleção alheia)
    private boolean ehDoUsuarioLogado(Long gladiadorId, HttpSession session){
        try {
            Gladiador gladiador = gladiadorservice.pesquisarGladiador(gladiadorId);
            return gladiador.getUsuario().getId().equals(idDaSessao(session));
        } catch (IllegalArgumentException e) {
            return false;
        }
    }
}