import javax.sound.sampled.*;
import java.io.File;

public class Animal {
    String nomeAnimal;  
    int numeroDePatas;
    boolean temRabo;
    String cor;
    int idade;
    double peso;
    String tipoAlimentacao;
    char genero;
    
    
    public void printStatus() {
        System.out.println("Nome " + nomeAnimal);
        System.out.println("Numero de patas " + numeroDePatas);
        System.out.println("Tem rabo ? " + temRabo);
        System.out.println("Qual a cor do animal? " + cor);
        System.out.println("Qual a idade do animal? " + idade);
        System.out.println("Qual o peso? " + peso);
        System.out.println("Qual o tipo de alimentação " + tipoAlimentacao);
        System.out.println("Qual o genero? " + genero);
        System.out.println("--------------------------");
    }
    
    public void tocarSom(String arquivo) {
        try {
            AudioInputStream audio = AudioSystem.getAudioInputStream(new File(arquivo));
            Clip clip = AudioSystem.getClip();
            clip.open(audio);
            clip.start();
            Thread.sleep(10001);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
    
    public void emitirSom() {
        switch(nomeAnimal) {
            case "Max": 
                tocarSom("C:\Users\aluno\Desktop\project\Som\Cachorro.wav");
                break;
            case "Beto": 
                tocarSom("C:\Users\aluno\Desktop\project\Som\Gato.wav");
                break;
            default:
                System.out.println(nomeAnimal + " não faz som conhecido");
        }
    }
    
    public static void main(String[] args) {
        
        Animal cachorro = new Animal();
        cachorro.nomeAnimal = "Max";
        cachorro.numeroDePatas = 4;
        cachorro.temRabo = true;
        cachorro.cor = "Dourado";
        cachorro.idade = 4;
        cachorro.peso = 20.0;
        cachorro.tipoAlimentacao = "Ração";
        cachorro.genero = 'M';
        
        
        Animal gato = new Animal();
        gato.nomeAnimal = "Beto";
        gato.numeroDePatas = 4;
        gato.temRabo = true;
        gato.cor = "Cinza";
        gato.idade = 2;
        gato.peso = 10.0;
        gato.tipoAlimentacao = "Ração";
        gato.genero = 'F';
        
        cachorro.printStatus();
        gato.printStatus();
        cachorro.emitirSom();
        gato.emitirSom();
    }
}
