<template>
  <v-dialog
    v-model="show"
    persistent
    width="1000"
    class="elevation-0"
    v-if="isLogged && profile"
  >
    <v-card>
      <v-toolbar color="primary" dark>
        <v-toolbar-title>{{ $t("dialogAgreementTitle") }}</v-toolbar-title>
        <v-spacer></v-spacer>
        <v-btn icon @click.stop="close" :disabled="user.ForceAgreementAccept">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </v-toolbar>
      <v-card-text class="text-h4 pa-4 pb-0">
        <v-row>
          <v-col cols="12" class="pb-0">
            <p>
              Si es usted usuario, cliente o empleado de Elementia S.A.B. de
              C.V. y desea tener acceso a nuestro Portal Clientes, por favor lea
              nuestro convenio de términos y condiciones de uso:
            </p>
            <p>CONVENIO PARA EL USO DEL PORTAL CLIENTES</p>
            <p>
              Convenio que celebran por una parte Elementia S.A.B. de C.V., a
              quienes se denominará como Elementia, y por la otra parte usuario,
              cliente o empleado a quien se denominará indistintamente usuarios,
              para el uso por parte de estos últimos del canal de comunicación
              denominado Portal Clientes, mismo que es propiedad de Elementia,
              que tiene como fin simplificar y automatizar el proceso de la
              gestión comercial con su red de distribución:
            </p>
            <ol>
              <li>
                Definición
                <p>
                  Portal Clientes es un sistema electrónico de propiedad
                  exclusiva de Elementia que esta última pone a disposición de
                  todos sus usuarios como una herramienta de apoyo para el
                  intercambio de información y desarrollo de transacciones
                  comerciales con sus usuarios, bajo un marco sujeto a reglas de
                  interacción que a continuación se indican y que son conocidas
                  particularmente por el usuario, obligándose ambas partes a
                  cumplir las mismas en tiempo y forma. Al efecto por este
                  conducto, Elementia y el usuario confirman respectivamente la
                  aceptación y reconocimiento de los siguientes compromisos
                  generales:
                </p>
              </li>
              <li>
                Compromisos
                <h5>Por el usuario:</h5>
                <ul style="list-style: disc">
                  <li>
                    Realizar en su empresa, los ajustes y adecuaciones
                    suficientes y necesarias para el acceso del Portal Clientes
                  </li>
                  <li>
                    Asignar al personal de ventas, distribución y a todo el
                    personal que sea necesario estar involucrado y comprometido
                    con el nuevo esquema de trabajo, para permitir el adecuado
                    uso del Portal Clientes.
                  </li>
                  <li>
                    Proporcionar a su personal el equipo de cómputo
                    cualitativamente óptimo, para el desempeño de las
                    operaciones con el Portal Clientes. (Ver detalle técnicos en
                    el punto 5).
                  </li>
                  <li>
                    Realizar las adecuaciones requeridas para que dicho equipo
                    cuente con el servicio de conexión a Internet.
                  </li>
                  <li>
                    Participar en los eventos informativos y de capacitación
                    convocados por Elementia.
                  </li>
                  <li>
                    Dar buen uso al portal, a no utilizarlo para fines distintos
                    a los aquí establecidos y a no permitir el acceso al Portal
                    Clientes a terceras personas ajenas al presente convenio.
                  </li>
                  <li>
                    El usuario será el único responsable y deberá de pagar los
                    daños y perjuicios que su negligencia, dolo o mala fe en
                    cuanto al uso y/o acceso al portal, pudiera llegar a
                    ocasionar a Elementia.
                  </li>
                </ul>
                <h5>Por Elementia:</h5>
                <ul style="list-style: disc">
                  <li>
                    Apoyar en lo que le corresponda al usuario en el uso y buen
                    funcionamiento del Portal Clientes.
                  </li>
                  <li>
                    Asignar personal responsable, involucrado y comprometido con
                    la mejora continua del Portal Clientes, para obtener su
                    óptimo desempeño, incluyendo a las áreas involucradas.
                  </li>
                  <li>
                    Proporcionar al usuario capacitación y difusión sobre el
                    portal.
                  </li>
                  <li>
                    Realizar el monitoreo para el aseguramiento del proceso.
                  </li>
                </ul>
              </li>
              <li class="mt-4">
                Alcance
                <p>
                  El alcance de servicio de esta herramienta es a nivel nacional
                  e internacional. El Portal Clientes es una herramienta
                  orientada al comercio electrónico y como tal, abarca
                  operaciones comerciales entre Elementia y el usuario tales
                  como: pedidos, cotizaciones, pagos, y demás transacciones que
                  se pudieren llegar a integrar en el futuro, durante las
                  continuas mejoras al portal.
                </p>
              </li>
              <li>
                Condiciones y definición de los participantes
                <p>
                  La funcionalidad del Portal Clientes, es el resultado de la
                  libre aceptación del usuario a ingresar y utilizar el portal
                  desarrollado por Elementia y puesta a su disposición para
                  simplificar y agilizar las diversas operaciones y
                  transacciones electrónicas entre ambas partes. En
                  consecuencia, la aceptación del usuario del Portal Clientes
                  y/o el uso por el usuario de las claves de acceso
                  proporcionadas por Elementia, representa la aceptación expresa
                  del usuario a los compromisos por él aquí establecidos y
                  asumidos, así como su obligación de realizar un uso
                  responsable del Portal Clientes y conforme a los requisitos
                  propios de su operación, precisamente con el objeto de apoyar
                  las operaciones que realiza entre Elementia y el usuario.
                </p>
                <p>
                  El personal de las partes, involucrado a nivel nacional e
                  internacional en el uso del Portal Clientes, entre Cementos
                  Fortaleza y el usuario, comprende a todo el personal
                  involucrado en todos los procesos de negocio y/o vinculado con
                  la generación de los documentos resultantes.
                </p>
              </li>
              <li>
                Organización de recursos y requisitos operativos
                <p>
                  Los detalles específicos operativos del portal, se encuentran
                  en el manual de usuario, el cual se encuentra en línea en el
                  Portal Clientes para fácil acceso y referencia del usuario a
                  través de la sección Ayuda.
                </p>
                <p>
                  El usuario por su parte, se asegurará de contar como mínimo,
                  con los recursos tecnológicos, materiales y humanos
                  suficientes y necesarios que en forma enunciativa más no
                  limitativa que a continuación se mencionan, para lograr un
                  eficiente uso del Portal Clientes:
                </p>
                <ul style="list-style: disc">
                  <li>
                    El personal involucrado del usuario cuente con las
                    condiciones y habilidades básicas para la navegación en
                    Internet, y un equipo de cómputo con las aplicaciones
                    Microsoft Internet Explorer, Google Chrome o Mozilla Firefox
                    en sus versiones más recientes.
                  </li>
                  <li>
                    Acceso a una conexión a Internet de alta velocidad
                    disponible para todos los interesados en el uso del Portal
                    Clientes.
                  </li>
                  <li>
                    Disponibilidad de una cuenta corporativa de correo
                    electrónico, única y compartida entre todas sus sucursales o
                    establecimientos, con el fin de recibir simultáneamente, a
                    nivel organización, las notificaciones, sugerencias, mejoras
                    y demás actualizaciones sobre el portal.
                  </li>
                  <li>
                    Una minuciosa organización entre sus establecimientos, así
                    como con la coordinación del personal de las diferentes
                    áreas de servicio involucradas, con atención de la cuenta
                    relacionada con las operaciones que realiza con Cementos
                    Fortaleza, con el fin de atender y retro-alimentar el portal
                    ordenadamente, en tiempo y forma. En consecuencia los
                    diferentes ejecutivos de cuenta regional, almacenes,
                    facturación, cobros, etc., de cada establecimiento, deberán
                    atender la gestión de los pedidos que les aplique
                    geográficamente, etc..
                  </li>
                  <li>
                    El usuario cuente y mantenga condiciones operativas
                    aceptadas durante el uso de Portal Clientes, a la firma del
                    presente.
                  </li>
                </ul>
                <p>
                  En las opciones interactivas de envío de comprobantes fiscales
                  es responsabilidad del usuario dar seguimiento a los mismos.
                </p>
              </li>
              <li>
                Control
                <p>
                  Con el uso de este portal, Elementia podrá generar reportes de
                  actividades o indicadores de desempeño del buen uso del portal
                  por parte del usuario. En caso necesario, Elementia podrá
                  solicitar aclaraciones al personal asignado por el usuario,
                  sobre correcciones necesarias de desempeño informando siempre
                  al usuario, para obtener de esté el apoyo de las medidas
                  pertinentes.
                </p>
              </li>
              <li>
                Acceso, usuario y contraseña
                <p>
                  Para poder utilizar el servicio de
                  <a href="https://portaldeclienteselmt.com/"
                    >https://portaldeclienteselmt.com/</a
                  >, el usuario deberá solicitar el acceso al Portal Clientes
                  directamente en la dirección indicada. Además, como se ha
                  establecido previamente, El usuario deberá contar con todo el
                  equipo necesario para establecer una conexión con Internet,
                  incluyendo una computadora u otro dispositivo de acceso. El
                  servicio de Portal Clientes se proporcionará al usuario por
                  Elementia como resultado de la aceptación del presente
                  convenio por el propio usuario.
                </p>
                <p>
                  A cada usuario se le asignará un usuario y contraseña después
                  de que se complete el proceso de registro y solicitud del
                  servicio, incluyendo además la aceptación del convenio. El
                  usuario será responsable absoluto de todas las acciones y
                  actos realizados por él a través de su usuario o cuenta. En
                  virtud de lo anterior el usuario se compromete a:
                </p>
                <ul style="list-style: disc">
                  <li>
                    Notificar inmediatamente a Elementia, cualquier uso no
                    autorizado de su contraseña o cuenta o de cualquier otra
                    falla de seguridad.
                  </li>
                  <li>
                    Asegurarse de que su cuenta sea cerrada al final de cada
                    sesión.
                  </li>
                  <li>
                    Responder e indemnizar a Elementia respecto de cualquier mal
                    uso del sistema Portal Clientes derivado de la negligencia,
                    dolo y/o mala fe imputables al usuario o a la persona a la
                    que éste dé acceso al portal.
                  </li>
                </ul>
                <p>
                  Las partes reconocen que su consentimiento ha sido otorgado
                  tomando asimismo en cuenta lo dispuesto por el artículo 80 y,
                  en lo aplicable, el Título Segundo Capítulo I y demás
                  relativos al comercio electrónico del Código de Comercio.
                </p>
                <p>
                  Elementia, no será responsable por las pérdidas, daños o
                  perjuicios que sufra el usuario, cuando este último incumpla
                  con lo dispuesto en este convenio.
                </p>
              </li>
              <li>
                Información confidencial
                <p>
                  Ambas partes acuerdan que derivado de la relación comercial
                  y/o de negocios que tienen o pudieran llegar a tener,
                  intercambiarán todo tipo de información confidencial propiedad
                  de cada una de ellas, incluyendo sin limitar, información
                  relativa a información financiera, administrativa, productos,
                  precios, sistemas, patentes, marcas, secretos industriales,
                  entre otras. Por tal motivo, ambas partes se obligan a no
                  revelar dicha información a ningún tercero ajeno al presente
                  convenio. En caso de incumplimiento por parte del usuario
                  respecto de la obligación de confidencialidad contenida en
                  esta cláusula éste será responsable de cualquier daño o
                  perjuicio que dicho incumplimiento hubiere causado o pudiere
                  causar a Elementia así como de cualquier tipo de
                  responsabilidad penal, civil, administrativa y/o de propiedad
                  intelectual a que pudiera hacerse acreedor, esto sin
                  detrimento de cualquier otra acción que Elementia tuviere
                  derecho a ejercitar para prevenir, limitar o reparar dicho
                  incumplimiento.
                </p>
              </li>
              <li>
                No relación laboral
                <p>
                  El usuario reconoce expresamente que es el único patrón del
                  personal que utilice para la venta de los bienes y/o la
                  prestación de los servicios a Elementia, por lo que Elementia
                  no es ni podrá ser considerado en ningún momento como
                  intermediario, beneficiario o patrón substituto o solidario
                  del personal del usuario. En virtud de lo anterior, el usuario
                  se obliga a sacar en paz y a salvo a Cementos Fortaleza de
                  cualquier tipo de reclamación, responsabilidad y/o demanda de
                  carácter laboral, seguridad social o de cualquier índole, que
                  de manera individual o colectiva, pudiera instaurar cualquier
                  miembro de su personal derivada de las relaciones laborales
                  entre el usuario y su personal, estando asimismo obligada a
                  rembolsar a Elementia cualquier erogación en que éste último
                  hubiera incurrido para su defensa, incluyendo sin limitar,
                  honorarios profesionales de abogados.
                </p>
              </li>
              <li>
                Aviso de privacidad
                <p>
                  Para acceder y/o utilizar el Portal Clientes, es posible que
                  se le solicite información personal, entre la que se incluye,
                  de manera enunciativa mas no limitativa, su nombre, dirección
                  de correo electrónico, teléfono, entre otros. Dicha
                  información será utilizada por Elementia y/o sus empresas
                  filiales para el manejo y administración del portal. Elementia
                  y/o sus empresas filiales se comprometen a llevar a cabo todas
                  las acciones tendientes a proteger la información y datos
                  personales que usted proporcione; usted en todo momento tendrá
                  el derecho de solicitar el acceso, rectificación, cancelación
                  y oposición a sus datos personales proporcionados, así como
                  para solicitar la limitación de uso o divulgación de éstos,
                  para lo cual será necesario hacer la solicitud a través de su
                  ejecutivo de cuenta. Cementos Fortaleza actuará como
                  responsable de las bases de datos de la información personal
                  que usted le proporcione y a cualquiera de sus empresas
                  filiales sin limitar, cumpliendo con todo lo dispuesto por la
                  Ley Federal de Protección de Datos Personales en Posesión de
                  los Particulares. Si usted quiere consultar el Aviso de
                  Privacidad de la empresa completo favor de acceder a la
                  siguiente liga:
                  <a
                    href="https://www.fortalezamateriales.com/aviso-de-privacidad-sab"
                    target="_blank"
                    >https://www.fortalezamateriales.com/aviso-de-privacidad-sab</a
                  >.
                </p>
              </li>
              <li>
                Vigencia
                <p>
                  El presente convenio tendrá una validez y vigencia indefinida,
                  durante y hasta que la relación comercial y/o de negocios
                  entre ambas empresas perdure, o bien, hasta que exista una
                  solicitud escrita por parte de Elementia sobre la terminación
                  de este convenio efectuada por al menos con 15 días hábiles de
                  anticipación a la fecha en que se pretenda hacer efectiva la
                  terminación. En este último supuesto, la terminación del
                  convenio no traerá responsabilidad comercial, ni costo
                  adicional alguno para Elementia.
                </p>
              </li>
            </ol>
            <p class="d-flex justify-end">{{ today }}</p>
            <p>
              <v-checkbox
                v-model="confirm"
                :label="$t('dialogAgreementLabelConfirm')"
                color="success"
                hide-details
              ></v-checkbox>
            </p>
          </v-col>
        </v-row>
      </v-card-text>
      <v-card-actions style="height: 60px">
        <v-spacer></v-spacer>
        <v-btn
          :disabled="!confirm || submitted"
          :dark="confirm && !submitted"
          @click.stop="accept($event)"
          color="primary"
        >
          <v-icon left> mdi-content-save </v-icon>
          {{ $t("buttonSave") }}
        </v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script>
import { mapState, mapActions } from "vuex";
import moment from "moment";

export default {
  name: "DialogAgreement",

  props: {
    visible: Boolean,
  },

  data: () => ({
    confirm: false,
    submitted: false,
  }),

  computed: {
    ...mapState({
      isLogged: (state) => state.session.isLogged,
      lang: (state) => state.session.lang,
      user: (state) => state.session.user,
      profile: (state) => state.profile.profile,
      result: (state) => state.user.result,
    }),

    show: {
      get() {
        return this.visible;
      },
    },

    today() {
      moment.locale(this.lang);
      return moment(new Date()).format("LLLL");
    },
  },

  methods: {
    ...mapActions({
      profileView: "profile/view",
      userAcceptAgreement: "user/acceptAgreement",
    }),

    close() {
      this.clean();
      this.$emit("close");
    },

    clean() {
      this.confirm = false;
    },

    async accept(e) {
      e.preventDefault();
      if (this.submitted) return false;
      this.submitted = true;
      const user = { Id: this.user.Id };
      await this.userAcceptAgreement({ user });
      this.submitted = false;
      this.$nextTick(() => {
        if (this.result) this.close();
      });
    },
  },

  watch: {
    show() {
      if (this.isLogged && this.show) this.profileView();
    },
  },
};
</script>

<style scoped>
</style>