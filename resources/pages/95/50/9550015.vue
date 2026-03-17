<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-1" dense>
      <v-col md="4">
        <v-row class="pt-1" dense>
          <v-col md="6">
            <BaseInput :label="$t('customer ')" v-model="modelSearchPartner.CUSTOMER"/>
          </v-col>
          <v-col md="6">
            <BaseInput :label="$t('charger')" v-model="modelSearchPartner.CHARGER"/>
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="6">
            <BaseInput :label="$t('tax_code')" v-model="modelSearchPartner.TAX_CODE"/>
          </v-col>
          <v-col md="4">
            <BaseInput :label="$t('contact')" v-model="modelSearchPartner.CONTACT"/>
          </v-col>
          <v-col md="2" class="d-flex justify-center">
            <BaseButton btn_type="icon" icon_type="search" :disabled="isProcessing" @onclick="onClick('searchMaster')"/>
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col cols="12">
            <DataGridView
              ref="grdPartner"
              select_mode="Single"
              :max_height="726"
              :header="headerList.grdPartner"
              sel_procedure="SP_SEL_9550015_PARTNER_NOCACHE"
              :filter_paras="[
                this.modelSearchPartner.CUSTOMER,
                this.modelSearchPartner.CHARGER,
                this.modelSearchPartner.TAX_CODE,
                this.modelSearchPartner.CONTACT,
              ]"
              @cellClick="onClick('grdPartnerClick')"
            />
          </v-col>
        </v-row>
      </v-col>
      <v-col md="8">
        <v-row class="pt-1" dense>
          <v-col md="2" class="d-flex align-end">
            <b>{{$t('list_charger_info')}}</b>
          </v-col>
          <v-col md="4">
            <BaseDatePicker v-model="modelSearchCharger.APPLY_DT" :label="$t('apply_date')"/>
          </v-col>
          <v-col md="4">
            <BaseSelect :label="$t('plan_ccy')" v-model="modelSearchCharger.ACTIVE" :lstData="dataSearchChargerList.activeList" item-text="NAME" item-value="CODE" :text_all="$t('all')"/>
          </v-col>
          <v-col md="2" class="d-flex justify-center">
            <BaseButton btn_type="icon" icon_type="search" @onclick="onClick('newMaster')" :disabled="isProcessing"/>
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="2">
          </v-col>
          <v-col md="3">
            <BaseDatePicker v-model="modelSetCharger.APPLY_FROM" :label="$t('apply_from')"/>
          </v-col>
          <v-col md="1">
            <BaseButton btn_type="icon" icon_type="set" @onclick="onClick('setChargerApplyFrom')" :disabled="isProcessing"/>
          </v-col>
          <v-col md="3">
            <BaseDatePicker v-model="modelSetCharger.APPLY_TO" :label="$t('apply_to')"/>
          </v-col>
          <v-col md="1">
            <BaseButton btn_type="icon" icon_type="set" @onclick="onClick('setChargerApplyTo')" :disabled="isProcessing"/>
          </v-col>
          <v-col md="2" class="d-flex justify-center">
            <BaseButton btn_type="icon" icon_type="new" @onclick="onClick('newCharger')" :disabled="isProcessing"/>
            <BaseButton btn_type="icon" icon_type="save" @onclick="onClick('saveCharger')" :disabled="isProcessing"/>
            <BaseButton btn_type="icon" icon_type="delete" @onclick="onClick('deleteCharger')" :disabled="isProcessing"/>
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="12">
            <DataGridView
              ref="grdCharger"
              :max_height="315"
              :header="headerList.grdCharger"
              sel_procedure="SP_SEL_9550015_D_NOCACHE"
              upd_procedure="SP_UPD_9550015_D_NOCACHE"
              :filter_paras="[
                modelVal.PK,
                modelSearchCharger.APPLY_DT,
                modelSearchCharger.ACTIVE
              ]"
              :update_paras="[
                'PK',
                'TLG_BPG_PLAN_CCY_PK',
                'YYYY',
                'MONTH_D',
                'TRANS_CCY',
                'PLAN_CCY',
                'EX_RATE_FROM',
                'EX_RATE_TO',
                'APPLY_DT',
                'DEFAULT_YN',
              ]"
            />
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="2" class="d-flex align-end">
            <b>{{$t('list_contact_info')}}</b>
          </v-col>
          <v-col md="4">
            <BaseDatePicker v-model="modelSearchContact.APPLY_DT" :label="$t('apply_date')"/>
          </v-col>
          <v-col md="4">
            <BaseSelect :label="$t('plan_ccy')" v-model="modelSearchContact.ACTIVE" :lstData="dataSearchContactList.activeList" item-text="NAME" item-value="CODE" :text_all="$t('all')"/>
          </v-col>
          <v-col md="2" class="d-flex justify-center">
            <BaseButton btn_type="icon" icon_type="search" @onclick="onClick('newMaster')" :disabled="isProcessing"/>
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="2">
          </v-col>
          <v-col md="3">
            <BaseDatePicker v-model="modelSetContact.APPLY_FROM" :label="$t('apply_from')"/>
          </v-col>
          <v-col md="1">
            <BaseButton btn_type="icon" icon_type="set" @onclick="onClick('setContactApplyFrom')" :disabled="isProcessing"/>
          </v-col>
          <v-col md="3">
            <BaseDatePicker v-model="modelSetContact.APPLY_TO" :label="$t('apply_to')"/>
          </v-col>
          <v-col md="1">
            <BaseButton btn_type="icon" icon_type="set" @onclick="onClick('setContactApplyTo')" :disabled="isProcessing"/>
          </v-col>
          <v-col md="2" class="d-flex justify-center">
            <BaseButton btn_type="icon" icon_type="new" @onclick="onClick('newContact')" :disabled="isProcessing"/>
            <BaseButton btn_type="icon" icon_type="save" @onclick="onClick('saveContact')" :disabled="isProcessing"/>
            <BaseButton btn_type="icon" icon_type="delete" @onclick="onClick('deleteContact')" :disabled="isProcessing"/>
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="12">
            <DataGridView
              ref="grdContact"
              :max_height="315"
              :header="headerList.grdContact"
              sel_procedure="SP_SEL_9550015_D_NOCACHE"
              upd_procedure="SP_UPD_9550015_D_NOCACHE"
              :filter_paras="[
                modelVal.PK,
                modelSearchContact.APPLY_DT,
                modelSearchContact.ACTIVE
              ]"
              :update_paras="[
                'PK',
                'TLG_BPG_PLAN_CCY_PK',
                'YYYY',
                'MONTH_D',
                'TRANS_CCY',
                'PLAN_CCY',
                'EX_RATE_FROM',
                'EX_RATE_TO',
                'APPLY_DT',
                'DEFAULT_YN',
              ]"
            />
          </v-col>
        </v-row>
      </v-col>
    </v-row>
</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  components: {
  },
  data: () => ({
    headerList:{
      grdPartner: [],
      grdCharger: [],
      grdContact: [],
    },
    modelSearchPartner: {
     CUSTOMER: null,
     CHARGER: null,
     TAX_CODE: null,
     CONTACT: null,
    },
    dataSearchChargerList:{
      activeList: [],
    },
    modelSearchCharger: {
      APPLY_DT: null,
      ACTIVE: null,
    },
    modelSetCharger: {
    },

    dataSearchContactList:{
      activeList: [],
    },
    modelSearchContact: {
      APPLY_DT: null,
      ACTIVE: null,
    },
    modelSetContact: {
    },
    modelVal: {
     PK: null,
    },
  }),
  async created() {
    await this.initDataList();
    await this.initHeaderList();
    await this.initModel();
  },
  mounted() {
  },
  watch: {
  },
  methods: {
    async onClick(pos) {
      switch(pos){
        case "searchMaster":
          this.$refs.grdPartner.loadData();
          break;
        case "grdPartnerClick":
          this.modelVal.PK = this.$refs.grdPartner.selectedDatas[0].PK;
          this.$refs.grdCharger.loadData();
          this.$refs.grdContact.loadData();
          break;
        case "newMaster":
          this.initModel();
          break;
        case "saveMaster":
          break;
        case "deleteMaster":
          if(this.modelMaster.PK){
            this.modelMaster._rowstatus = "d";
            this.$refs.grdPartner.loadData();
          }
          break;




          
        case "searchPartner":
          this.$refs.grdPartner.loadData();
          break;
        case "newDetail":
          this.$refs.grdCharger.addRowStruct({
            PK: null,
          });
          break;
        case "saveDetail":
          this.$refs.grdCharger.saveData();
          break;
        case "deleteDetail":
          this.$refs.grdCharger.deleteRows();
          break;





        case "searchContact":
          this.$refs.grdContact.loadData();
          break;
        case "newDetail":
          this.$refs.grdContact.addRowStruct({
            PK: null,
          });
          break;
        case "saveDetail":
          if(this.validate()){
            this.$refs.grdContact.saveData();
          }
          break;
        case "deleteDetail":
          this.$refs.grdContact.deleteRows();
          break;
      }
    },

    validate() {
      for(let row of this.$refs.grdContact.dataList){
        if(!row.CONTACT_ID) {
          this.showNotification("danger", this.$t("can_not_save"), this.$t("please_check_value_contact_id"));
          return false;
        }
      }
      return true;
    },

    async initHeaderList(){
      this.headerList.grdPartner =
      [
        {
          dataField: "PARTNER_ID",
          caption: this.$t("partner_id"),
          allowEditing: false,
        },
        {
          dataField: "PARTNER_NAME",
          caption: this.$t("partner_name"),
          allowEditing: false,
        },
        {
          dataField: "TAX_CODE",
          caption: this.$t("tac_code"),
          allowEditing: false,
        },
      ];
      this.headerList.grdCharger =
      [
        {
          dataField: "ROLE",
          caption: this.$t("role"),
          lookup: {
            dataSource: [
              {CODE: null, NAME: this.$t("none")},
              {CODE: "EXECUTIVE", NAME: this.$t("executive")},
              {CODE: "AM", NAME: this.$t("account_manager")},
              {CODE: "AS", NAME: this.$t("account_supporter")},
              {CODE: "HQ", NAME: this.$t("changer_of_korea")},
            ],
            valueExpr: 'CODE',
            displayExpr: 'NAME'
          },
        },
        {
          dataField: "EMP_ID",
          caption: this.$t("charger_id"),
          allowEditing: false,
        },
        {
          dataField: "FULL_NAME",
          caption: this.$t("charger_name"),
          allowEditing: false,
        },
        {
          dataField: "ORIGARNIZATION",
          caption: this.$t("origarnization"),
          allowEditing: false,
        },
        {
          dataField: "VALID_FROM",
          caption: this.$t("valid_from"),
          allowEditing: false,
        },
        {
          dataField: "VALID_TO",
          caption: this.$t("valid_to"),
          allowEditing: false,
        },
        {
          dataField: "active",
          caption: this.$t("tac_code"),
          allowEditing: false,
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("description"),
          allowEditing: false,
        },
      ];
      this.headerList.grdContact =
      [
        {
          dataField: "CONTACT_ID",
          caption: this.$t("contact_id"),
          allowEditing: false,
        },
        {
          dataField: "CONTACT_NM",
          caption: this.$t("contact_name"),
          allowEditing: false,
        },
        {
          dataField: "CONTACT_EMAIL",
          caption: this.$t("contact_email"),
          allowEditing: false,
        },
        {
          dataField: "CONTACT_PHONE",
          caption: this.$t("contact_phone"),
          allowEditing: false,
        },
        {
          dataField: "APPLY_FROM",
          caption: this.$t("apply_from"),
          allowEditing: false,
        },
        {
          dataField: "APPLY_TO",
          caption: this.$t("apply_to"),
          allowEditing: false,
        },
        {
          dataField: "ACTIVE_YN",
          caption: this.$t("active"),
          allowEditing: false,
        },
        {
          dataField: "DESCRIPTION",
          caption: this.$t("description"),
          allowEditing: false,
        },
      ];
    },

    async initDataList(){
      this.dataSearchChargerList.activeList = [{CODE: "Y", NAME: this.$t("yes")}, {CODE: "N", NAME: this.$t("no")}];
      this.dataSearchContactList.activeList = [{CODE: "Y", NAME: this.$t("yes")}, {CODE: "N", NAME: this.$t("no")}];
    },

    async initModel(){
    },
  },
};
</script>