<template>
  <v-row dense>
    <v-col md="3">
      <v-row dense>
        <v-col md="5">
          <BaseDatePicker today v-model="modelSearch.FROM_DATE" :label="$t('from_date')"/>
        </v-col>
        <v-col md="5">
          <BaseDatePicker today v-model="modelSearch.TO_DATE" :label="$t('to_date')"/>
        </v-col>
        <v-col md="2" class="d-flex justify-center">
          <BaseButton btn_type="icon" icon_type="search" :disabled="isProcessing" @onclick="onClick('search')"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="12">
          <BaseInput :label="$t('customer')" v-model="modelSearch.CUSTOMER"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="12">
          <BaseInput :label="$t('serial_no')" v-model="modelSearch.SERIAL_NO"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="6">
          <BaseSelect :label="$t('plant')" v-model="modelSearch.PLANT" :lstData="dataSearchList.plantList" item-text="NM" item-value="PK" :text_all="$t('all')"/>
        </v-col>
        <v-col md="6">
          <BaseSelect :label="$t('status')" v-model="modelSearch.STATUS" :lstData="dataSearchList.statusList" item-text="NAME" item-value="CODE"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col cols="12">
          <DataGridView
            ref="grdSearch"
            select_mode="Single"
            :max_height="590"
            :header="headerList.grdSearch"
            sel_procedure="SP_SEL_SH10070_TAB2_NOCACHE"
            :filter_paras="[
              this.modelSearch.FROM_DATE,
              this.modelSearch.TO_DATE,
              this.modelSearch.SERIAL_NO,
              this.modelSearch.CUSTOMER ,
              this.modelSearch.PLANT,
              this.modelSearch.STATUS,
            ]"
            @cellClick="onClick('grdSearchClick')"
          />
        </v-col>
      </v-row>
    </v-col>
    <v-col md="9">
      <v-row class="pt-1" dense>
        <v-col md="3">
          <BaseInput readonly :label="$t('serial_no')" v-model="modelMaster.SERIAL_NO"/>
        </v-col>
        <v-col md="3">
          <BaseInput :label="$t('cm_serial_no')" v-model="modelMaster.CM_SERIAL_NO"/>
        </v-col>
        <v-col md="3">
          <BaseDatePicker today v-model="modelMaster.REQ_DATE" :label="$t('request_date')"/>
        </v-col>
        <v-col md="3" class="d-flex justify-center">
          <BaseButton btn_type="icon" icon_type="new" @onclick="onClick('new')" :disabled="isProcessing"/>
          <BaseButton btn_type="icon" icon_type="delete" @onclick="modelMaster.PK ? $refs.refDeleteConfirm.dialogIsShow = true : showNotification('warning', $t('delete'), $t('please_select_serial_no_to_delete'))" :disabled="isProcessing"/>
          <BaseButton btn_type="icon" icon_type="save" @onclick="onClick('save')" :disabled="isProcessing"/>
          <BaseButton btn_type="icon" icon_type="pdf" @onclick="modelMaster.PK ? onClick('pdf') : showNotification('warning', $t('delete'), $t('please_select_serial_no_to_print_report'))" :disabled="isProcessing"/>
          <BaseButton btn_type="icon" icon_type="attachment" @onclick="onClick('attachment')" :disabled="isProcessing"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="6">
          <BaseSelect :label="$t('nation')" v-model="modelMaster.NATION" :lstData="dataMasterList.destNationList" item-text="NAME" item-value="CODE" :text_all="$t('none')"/>
        </v-col>
        <v-col md="6">
          <BaseSelect :label="$t('plant')" v-model="modelMaster.TCO_BUSPLACE_PK" :lstData="dataMasterList.plantList" item-text="NM" item-value="PK" v-on:change="changePlant"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="6">
          <BaseInput :label="$t('customer')" v-model="modelMaster.CUSTOMER_NM" :placeholder="$t('doubleclick_to_get_data')" @dblClick="onClick('popCustomer')">
            <template v-slot:append>
              <div class="d-flex">
                <BaseIcon icon_size icon_type="popup" @click="onClick('popCustomer')" class="mr-2"/>
                <BaseIcon icon_size icon_type="reset" @click="onClick('resetCustomer')"/>
              </div>
            </template>
          </BaseInput>
        </v-col>
        <v-col md="6">
          <BaseSelect :label="$t('size')" v-model="modelMaster.SIZE_CODE" :lstData="dataMasterList.sizeList" item-text="NAME" item-value="CODE" :text_all="$t('none')"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="6">
          <BaseInput :label="$t('color_name_cap')" v-model="modelMaster.COLOR_NAME_CAP"/>
        </v-col>
        <v-col md="6">
          <BaseInput :label="$t('color_name_body')" v-model="modelMaster.COLOR_NAME_BODY"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="6">
          <BaseInput :label="$t('quantity')" v-model="modelMaster.QUANTITY" number precision="0"/>
        </v-col>
        <v-col md="6">
          <BaseSelect :label="$t('unit')" v-model="modelMaster.UNIT" :lstData="dataMasterList.unitList" item-text="NAME" item-value="CODE"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="6">
          <BaseSelect :label="$t('printing_type')" v-model="modelMaster.PRINT_TYPE" :lstData="dataMasterList.printTypeList" item-text="NAME" item-value="CODE" :text_all="$t('none')"/>
        </v-col>
        <v-col md="6">
          <BaseInput :label="$t('delivery_address')" v-model="modelMaster.DELI_TO"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="6">
          <BaseInput :label="$t('printing_text_cap')" v-model="modelMaster.PRINT_TEXT_CAP"/>
        </v-col>
        <v-col md="6">
          <BaseInput :label="$t('printing_ink_cap')" v-model="modelMaster.PRINT_INK_CAP"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="6">
          <BaseInput :label="$t('printing_text_body')" v-model="modelMaster.PRINT_TEXT_BODY"/>
        </v-col>
        <v-col md="6">
          <BaseInput :label="$t('printing_ink_body')" v-model="modelMaster.PRINT_INK_BODY"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="12">
          <BaseInput :label="$t('remark')" v-model="modelMaster.DESCRIPTION"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="12">
          <BaseInput :label="$t('remark2')" v-model="modelMaster.DESCRIPTION_2"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="4">
          <BaseInput :label="$t('tracking_no')" v-model="modelMaster.TRACKING_NO"/>
        </v-col>
        <v-col md="4">
          <BaseSelect :label="$t('status')" v-model="modelMaster.STATUS" :lstData="dataMasterList.statusList" item-text="NAME" item-value="CODE" v-on:change="changeStatus"/>
        </v-col>
        <v-col md="2">
          <BaseInput readonly :label="$t('charger_office_id')" v-model="modelMaster.INPUT_OFFICE_ID"/>
        </v-col>
        <v-col md="2">
          <BaseInput readonly :label="$t('charger_office_nm')" v-model="modelMaster.INPUT_OFFICE_NM"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="3">
          <BaseDatePicker today v-model="modelMaster.DISPATCH_DATE" :label="$t('date_of_dispatch')"/>
        </v-col>
        <v-col md="3">
          <BaseDatePicker v-model="modelMaster.SEND_DT" :label="$t('sending_date')"/>
        </v-col>
        <v-col md="3">
          <BaseDatePicker v-model="modelMaster.APPROVE_DATE" :label="$t('approve_date')" :readonly="modelMaster.STATUS == '10' || modelMaster.STATUS == '30'"/>
        </v-col>
        <v-col md="3">
          <BaseDatePicker v-model="modelMaster.REJECT_DATE" :label="$t('reject_date')" :readonly="modelMaster.STATUS == '10' || modelMaster.STATUS == '20'"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="12">
          <BaseWrapper color="primary-gradient" height="20"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="3">
          <BaseDatePicker v-model="modelMaster.POSSIBLE_DATE" :label="$t('possible_date')"/>
        </v-col>
        <v-col md="3">
          <BaseDatePicker v-model="modelMaster.FINISH_DATE" :label="$t('finish_date')"/>
        </v-col>
        <v-col md="3">
          <BaseInput readonly :label="$t('charger_fac_id')" v-model="modelMaster.INPUT_FAC_ID"/>
        </v-col>
        <v-col md="3">
          <BaseInput readonly :label="$t('charger_fac_nm')" v-model="modelMaster.INPUT_FAC_NM"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="6">
          <BaseSelect :label="$t('printing_type')" v-model="modelMaster.PRINT_TYPE2" :lstData="dataMasterList.printingType2List" item-text="NAME" item-value="CODE" :text_all="$t('none')"/>
        </v-col>
        <v-col md="6">
          <BaseInput :label="$t('art_work_ref_no')" v-model="modelMaster.ART_WORK_REF_NO"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="6">
          <BaseInput :label="$t('printing_text_cap')" v-model="modelMaster.PRINT_TEXT_CAP2"/>
        </v-col>
        <v-col md="6">
          <BaseInput :label="$t('printing_ink_cap')" v-model="modelMaster.PRINT_INK_CAP2"/>
        </v-col>
      </v-row>
      <v-row class="pt-1" dense>
        <v-col md="6">
          <BaseInput :label="$t('printing_text_body')" v-model="modelMaster.PRINT_TEXT_BODY2"/>
        </v-col>
        <v-col md="6">
          <BaseInput :label="$t('printing_ink_body')" v-model="modelMaster.PRINT_INK_BODY2"/>
        </v-col>
      </v-row>
    </v-col>
  <PartnerDialog ref="refCustomer" @callBackData="callBackCustomer"/>
  <ConfirmDialog ref="refDeleteConfirm" :dialogInfo="[$t('do_you_want_delete'),'warning']" @onConfirm="onClick('delete')" />
  </v-row>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",
  components: {
    PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
    ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
  },
  data: () => ({
    headerList:{
      grdSearch: [],
    },
    dataSearchList:{
      plantList: [],
      statusList: [],
    },
    modelSearch: {
      FROM_DATE: null,
      TO_DATE: null,
      SERIAL_NO: null,
      CUSTOMER : null,
      PLANT: null,
      STATUS: null,
    },
    dataMasterList:{
      plantList: [],
      destNationList: [],
      sizeList: [],
      unitList: [],
      printTypeList: [],
      statusList: [],
      printingType2List: [],
    },
    modelMaster: {
      _rowstatus: null,
      PK: null,
      REQ_DATE: null,
      SERIAL_NO: null,
      CM_SERIAL_NO: null,
      NATION: null,
      CUSTOMER_PK: null,
      CUSTOMER_NM: null,
      SIZE_CODE: null,
      COLOR_NAME_CAP: null,
      COLOR_NAME_BODY: null,
      QUANTITY: null,
      UNIT: null,
      PRINT_TYPE: null,
      PRINT_TEXT_CAP: null,
      PRINT_INK_CAP: null,
      PRINT_TEXT_BODY: null,
      PRINT_INK_BODY: null,
      DELI_TO: null,
      DESCRIPTION: null,
      DESCRIPTION_2: null,
      DISPATCH_DATE: null,
      TRACKING_NO: null,
      INPUT_OFFICE_BY: null,
      INPUT_OFFICE_ID: null,
      INPUT_OFFICE_NM: null,
      STATUS: null,
      APPROVE_DATE: null,
      REJECT_DATE: null,
      POSSIBLE_DATE: null,
      FINISH_DATE: null,
      ART_WORK_REF_NO: null,
      INPUT_FAC_BY: null,
      INPUT_FAC_ID: null,
      INPUT_FAC_NM: null,
      SEND_DT: null,
      TCO_BUSPLACE_PK: null,
      PRINT_TYPE2: null,
      PRINT_TEXT_CAP2: null,
      PRINT_INK_CAP2: null,
      PRINT_TEXT_BODY2: null,
      PRINT_INK_BODY2: null,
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
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },
  methods: {
    async onClick(pos) {
      switch(pos){
        case "popCustomer":
          this.$refs.refCustomer.dialogIsShow = true;
          break;
        case "resetCustomer":
          this.modelMaster.CUSTOMER_PK = null;
          this.modelMaster.CUSTOMER_NM = null;
          break;
        case "search":
          this.$refs.grdSearch.loadData();
          break;
        case "new":
          this.initModel();
          break;
        case "delete":
          if(this.modelMaster.PK){
            this.modelMaster._rowstatus = "d";
            this.dsoMaster("update");
            this.onClick('search');
          }
          break;
        case "save":
            this.dsoMaster("update");
          break;
        case "pdf":
          this.report("pdf");
          break;
        case "grdSearchClick":
          this.modelMaster.PK = this.$refs.grdSearch.selectedDatas[0].PK;
          this.dsoMaster("select");
          break;
      }
    },

    async dsoMaster(action){
      await this._dsoCall({
        type: "control",
        selpro: "SP_SEL_SH10070_TAB2_M_NOCACHE",
        updpro: "SP_UPD_SH10070_TAB2_M_NOCACHE",
        para: [this.modelMaster.PK],
        elname: [
          "_rowstatus",
          "PK",
          "REQ_DATE",
          "SERIAL_NO",
          "CM_SERIAL_NO",
          "NATION",
          "CUSTOMER_PK",
          "CUSTOMER_NM",
          "SIZE_CODE",
          "COLOR_NAME_CAP",
          "COLOR_NAME_BODY",
          "QUANTITY",
          "UNIT",
          "PRINT_TYPE",
          "PRINT_TEXT_CAP",
          "PRINT_INK_CAP",
          "PRINT_TEXT_BODY",
          "PRINT_INK_BODY",
          "DELI_TO",
          "DESCRIPTION",
          "DESCRIPTION_2",
          "DISPATCH_DATE",
          "TRACKING_NO",
          "INPUT_OFFICE_BY",
          "INPUT_OFFICE_ID",
          "INPUT_OFFICE_NM",
          "STATUS",
          "APPROVE_DATE",
          "REJECT_DATE",
          "POSSIBLE_DATE",
          "FINISH_DATE",
          "ART_WORK_REF_NO",
          "INPUT_FAC_BY",
          "INPUT_FAC_ID",
          "INPUT_FAC_NM",
          "SEND_DT",
          "TCO_BUSPLACE_PK",
          "PRINT_TYPE2",
          "PRINT_TEXT_CAP2",
          "PRINT_INK_CAP2",
          "PRINT_TEXT_BODY2",
          "PRINT_INK_BODY2",
        ],
        data: this.modelMaster,
      }, action, false).then((res) => {
        if(res){
          switch(action){
            case "select":
              this.modelMaster = {...res};
              this.modelMaster._rowstatus = "u";
              break;
            case "update":
              switch(this.modelMaster._rowstatus){
                case "i":
                  this.modelMaster = {...res};
                  this.modelMaster._rowstatus = "u";
                  break
                case "u":
                  this.modelMaster = {...res};
                  this.modelMaster._rowstatus = "u";
                  break;
                case "d":
                  this.onClick('new');
                  break;
              }
              break;
            }
          }
      });
    },

    callBackCustomer(data){
      this.modelMaster.CUSTOMER_PK = data.PK;
      this.modelMaster.CUSTOMER_NM = data.PARTNER_NAME;
    },

    async initHeaderList(){
      this.headerList.grdSearch = 
      [
        {
          dataField: "SERIAL_NO",
          caption: this.$t("serial_no"),
          allowEditing: false,
        },
        {
          dataField: "REQ_DATE",
          caption: this.$t("request_dt"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          allowEditing: false,
        },
        {
          dataField: "CUSTOMER_NM",
          caption: this.$t("customer"),
          allowEditing: false,
        },
        {
          dataField: "CM_SERIAL_NO",
          caption: this.$t("cm_serial"),
          allowEditing: false,
        },
      ];
    },

    async changePlant(){
      this.dataMasterList.sizeList = await this._getDataList("SP_LST_SH10070_TAB2_NOCACHE", ["SIZE", "LGMF0020", this.modelMaster.TCO_BUSPLACE_PK]);
      this.dataMasterList.printTypeList = await this._getDataList("SP_LST_SH10070_TAB2_NOCACHE", ["PRINT_TYPE", "LGMF0070", this.modelMaster.TCO_BUSPLACE_PK]);
      this.dataMasterList.printingType2List = await this._getDataList("SP_LST_SH10070_TAB2_NOCACHE", ["PRINT_TYPE", "LGMF0070", this.modelMaster.TCO_BUSPLACE_PK]);
    },

    async changeStatus(){
      if(this.modelMaster.STATUS == "10"){
        this.modelMaster.APPROVE_DATE = null;
        this.modelMaster.REJECT_DATE = null;
      }
      else if(this.modelMaster.STATUS == "20"){
        this.modelMaster.REJECT_DATE = null;
      }
      else if(this.modelMaster.STATUS == "30"){
        this.modelMaster.APPROVE_DATE = null;
      }
    },

    async initDataList(){
      this.dataSearchList.plantList = await this._getDataList("SP_LST_SH10070_TAB2_NOCACHE", ["PLANT", null, null]);
      this.dataSearchList.statusList = [{CODE: "Y", NAME: this.$t("dom")}, {CODE: "N", NAME: this.$t("exp")}];
      this.dataMasterList.plantList = await this._getDataList("SP_LST_SH10070_TAB2_NOCACHE", ["PLANT", null, null]);
      this.dataMasterList.destNationList = await this._getDataList("SP_LST_SH10070_TAB2_NOCACHE", ["COUNTRY", null, null]);
      this.dataMasterList.sizeList = await this._getDataList("SP_LST_SH10070_TAB2_NOCACHE", ["SIZE", "LGMF0020", this.modelMaster.TCO_BUSPLACE_PK]);
      this.dataMasterList.printTypeList = await this._getDataList("SP_LST_SH10070_TAB2_NOCACHE", ["PRINT_TYPE", "LGMF0070", this.modelMaster.TCO_BUSPLACE_PK]);
      this.dataMasterList.printingType2List = await this._getDataList("SP_LST_SH10070_TAB2_NOCACHE", ["PRINT_TYPE", "LGMF0070", this.modelMaster.TCO_BUSPLACE_PK]);
      this.dataMasterList.unitList = await this._getDataList("SP_LST_SH10070_TAB2_NOCACHE", ["UNIT", null, null]);
      this.dataMasterList.statusList = [{CODE: "10", NAME: this.$t("waiting")}, {CODE: "20", NAME: this.$t("approved")}, {CODE: "30", NAME: this.$t("rejected")}, {CODE: "40", NAME: this.$t("received")}, {CODE: "50", NAME: this.$t("sent")}];
    },

    async initModel(){
      this.modelMaster._rowstatus = "i";
      this.modelMaster.PK = null;
      this.modelMaster.REQ_DATE = new Date().toISOString().substr(0, 10).replaceAll("-","");
      this.modelMaster.SERIAL_NO = "- new -";
      this.modelMaster.CM_SERIAL_NO = null;
      this.modelMaster.NATION = null;
      this.modelMaster.CUSTOMER_PK = null;
      this.modelMaster.CUSTOMER_NM = null;
      this.modelMaster.SIZE_CODE = null;
      this.modelMaster.COLOR_NAME_CAP = null;
      this.modelMaster.COLOR_NAME_BODY = null;
      this.modelMaster.QUANTITY = null;
      this.modelMaster.UNIT = "PCS";
      this.modelMaster.PRINT_TYPE = null;
      this.modelMaster.PRINT_TEXT_CAP = null;
      this.modelMaster.PRINT_INK_CAP = null;
      this.modelMaster.PRINT_TEXT_BODY = null;
      this.modelMaster.PRINT_INK_BODY = null;
      this.modelMaster.DELI_TO = null;
      this.modelMaster.DESCRIPTION = null;
      this.modelMaster.DESCRIPTION_2 = null;
      this.modelMaster.DISPATCH_DATE = new Date().toISOString().substr(0, 10).replaceAll("-","");
      this.modelMaster.TRACKING_NO = null;
      this.modelMaster.INPUT_OFFICE_BY = null;
      this.modelMaster.INPUT_OFFICE_ID = null;
      this.modelMaster.INPUT_OFFICE_NM = null;
      this.modelMaster.STATUS = "10";
      this.modelMaster.APPROVE_DATE = null;
      this.modelMaster.REJECT_DATE = null;
      this.modelMaster.POSSIBLE_DATE = null;
      this.modelMaster.FINISH_DATE = null;
      this.modelMaster.ART_WORK_REF_NO = null;
      this.modelMaster.INPUT_FAC_BY = null;
      this.modelMaster.INPUT_FAC_ID = null;
      this.modelMaster.INPUT_FAC_NM = null;
      this.modelMaster.SEND_DT = null;
      this.modelMaster.TCO_BUSPLACE_PK = 1;
      this.modelMaster.PRINT_TYPE2 = null;
      this.modelMaster.PRINT_TEXT_CAP2 = null;
      this.modelMaster.PRINT_INK_CAP2 = null;
      this.modelMaster.PRINT_TEXT_BODY2 = null;
      this.modelMaster.PRINT_INK_BODY2 = null;
    },

    async report(type) {
      let report = "rpt_SH10070TAB2";
      try{
        this._ExcelSaveAs(await this.$axios.$get('/dso/makereport', {responseType: "blob", params: {
          template: "report/SH/20/" + report + ".xlsx",
          excel: JSON.stringify([{
            sheet: 1,               
            insertRange: [{
              range: "A1:E22", proc: "SP_RPT_SH10070_TAB2_M_NOCACHE", params: [this.modelMaster.PK, this.user.USER_NAME]
            }],
          }]),
          convert: type}
        }), report + "." + type);
      } catch (e) {
        this.showNotification("danger", this.$t("fail_to_export_report"), "", 4000);
      }
    },
  },
};
</script>
