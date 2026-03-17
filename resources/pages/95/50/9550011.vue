<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-1" dense>
      <v-col md="4">
        <v-row class="pt-1" dense>
          <v-col md="10">
            <BaseDatePicker v-model="modelSearch.YEAR" :label="$t('year')" year today/>
          </v-col>
          <v-col md="2" class="d-flex justify-center">
            <BaseButton btn_type="icon" icon_type="search" :disabled="isProcessing" @onclick="onClick('search')"/>
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col cols="12">
            <DataGridView
              ref="grdSearch"
              select_mode="Single"
              :max_height="771"
              :header="headerList.grdSearch"
              sel_procedure="SP_SEL_9550011_NOCACHE"
              :filter_paras="[
                this.modelSearch.YEAR,
              ]"
              @cellClick="onClick('grdSearchClick')"
            />
          </v-col>
        </v-row>
      </v-col>
      <v-col md="8">
          <v-row class="pt-1" dense>
          <v-col md="1">
            <BaseDatePicker v-model="modelMaster.YYYY" :label="$t('year')" year today/>
          </v-col>
          <v-col md="1">
            <BaseInput :label="$t('plan_ccy_unit')" v-model="modelMaster.CCY_UNIT" precision="0" number/>
          </v-col>
          <v-col md="2">
            <BaseSelect :label="$t('trans_ccy')" v-model="modelMaster.TRANS_CCY" :lstData="dataMasterList.transCCYList" item-text="NAME" item-value="CODE"/>
          </v-col>
          <v-col md="2">
            <BaseSelect :label="$t('plan_ccy')" v-model="modelMaster.CCY" :lstData="dataMasterList.ccyList" item-text="NAME" item-value="CODE"/>
          </v-col>
          <v-col md="1">
            <BaseInput :label="$t('default_ex_rate')" v-model="modelMaster.DEFAULT_EX_RATE" precision="0" number/>
          </v-col>
          <v-col md="3">
            <BaseInput :label="$t('description')" v-model="modelMaster.DESCRIPTION"/>
          </v-col>
            <v-col md="2" class="d-flex justify-center">
              <BaseButton btn_type="icon" icon_type="new" @onclick="onClick('newMaster')" :disabled="isProcessing"/>
              <BaseButton btn_type="icon" icon_type="save" @onclick="onClick('saveMaster')" :disabled="isProcessing"/>
              <BaseButton btn_type="icon" icon_type="delete" @onclick="onClick('deleteMaster')" :disabled="isProcessing"/>
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col md="10">
            </v-col>
            <v-col md="2" class="d-flex justify-center">
              <BaseButton btn_type="icon" icon_type="new" @onclick="onClick('newDetail')" :disabled="isProcessing"/>
              <BaseButton btn_type="icon" icon_type="save" @onclick="onClick('saveDetail')" :disabled="isProcessing"/>
              <BaseButton btn_type="icon" icon_type="delete" @onclick="onClick('deleteDetail')" :disabled="isProcessing"/>
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col md="12">
              <DataGridView
                ref="grdDetail"
                :max_height="730"
                :header="headerList.grdDetail"
                sel_procedure="SP_SEL_9550011_D_NOCACHE"
                upd_procedure="SP_UPD_9550011_D_NOCACHE"
                :filter_paras="[modelMaster.PK]"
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
      grdSearch: [],
      grdDetail: [],
    },
    modelSearch: {
      YEAR: null,
    },
    dataMasterList:{
      transCCYList: [],
      ccyList: [],
    },
    modelMaster: {
      _rowstatus: null,
      PK: null,
      YYYY: null,
      CCY_UNIT: null,
      TRANS_CCY: null,
      CCY: null,
      DEFAULT_EX_RATE: null,
      DESCRIPTION: null,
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
    "modelMaster.YYYY"(val){
      for(let row of this.$refs.grdDetail.dataList){
        row.YYYY = val;
      }
    },
    "modelMaster.TRANS_CCY"(val){
      for(let row of this.$refs.grdDetail.dataList){
        row.TRANS_CCY = val;
      }
    },
    "modelMaster.CCY"(val){
      for(let row of this.$refs.grdDetail.dataList){
        row.PLAN_CCY = val;
      }
    },
  },
  methods: {
    async onClick(pos) {
      switch(pos){
        case "search":
          this.$refs.grdSearch.loadData();
          break;
        case "grdSearchClick":
          this.modelMaster.PK = this.$refs.grdSearch.selectedDatas[0].PK;
          this.dsoMaster("select");
          this.$refs.grdDetail.loadData();
          break;
        case "newMaster":
          this.initModel();
          break;
        case "saveMaster":
          if(this.validate()){
            this.dsoMaster("update");
          }
          break;
        case "deleteMaster":
          if(this.modelMaster.PK){
            this.modelMaster._rowstatus = "d";
            this.dsoMaster("update");
            this.$refs.grdSearch.loadData();
          }
          break;
        case "newDetail":
          this.$refs.grdDetail.addRowStruct({
            PK: null,
            TLG_BPG_PLAN_CCY_PK: this.modelMaster.PK,
            YYYY: this.modelMaster.YYYY,
            MONTH_D: "00",
            TRANS_CCY: this.modelMaster.TRANS_CCY,
            PLAN_CCY: this.modelMaster.CCY,
            EX_RATE_FROM: 1,
            EX_RATE_TO: null,
            APPLY_DT: new Date().toISOString().substr(0, 10).replaceAll("-",""),
            DEFAULT_YN: "N",
          });
          break;
        case "saveDetail":
          if(this.validate()){
            if(!this.modelMaster.PK || this.modelMaster.PK == 0){
              this.showNotification("danger", this.$t("can_not_save"), this.$t("please_save_master_data_first"));
            }
            else{
              this.$refs.grdDetail.saveData();
            }
          }
          break;
        case "deleteDetail":
          if(this.$refs.grdSearch.selectedDatas[0].DEFAULT_YN == "Y"){
            this.showNotification("danger", this.$t("can_not_delete"), this.$t("can_not_delete_row_month_default_month_00"));
          }
          else{
            this.$refs.grdDetail.deleteRows();
          }
          break;
      }
    },

    async dsoMaster(action){
      await this._dsoCall({
        type: "control",
        selpro: "SP_SEL_9550011_M_NOCACHE",
        updpro: "SP_UPD_9550011_M_NOCACHE",
        para: [this.modelMaster.PK],
        elname: [
          "_rowstatus",
          "PK",
          "YYYY",
          "TRANS_CCY",
          "CCY",
          "CCY_UNIT",
          "DEFAULT_EX_RATE",
          "REMARK",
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
                  for(let row of this.$refs.grdDetail.dataList){
                    row.TLG_BPG_PLAN_CCY_PK = this.modelMaster.PK;
                  }
                  this.onClick("saveDetail");
                  this.onClick("search");
                  break
                case "u":
                  this.modelMaster = {...res};
                  this.modelMaster._rowstatus = "u";
                  this.onClick("saveDetail");
                  break;
                case "d":
                  this.onClick('newMaster');
                  break;
              }
              break;
            }
          }
      });
    },

    validate() {
      for(let row of this.$refs.grdDetail.dataList){
        if(!row.TRANS_CCY){
          this.showNotification("danger", this.$t("can_not_save"), this.$t("please_check_value_trans_ccy_again_at_month_" + row.MONTH_D));
          return false;
        }
        else if(!row.EX_RATE_FROM || !row.EX_RATE_TO || row.EX_RATE_FROM == 0 || row.EX_RATE_TO == 0) {
          this.showNotification("danger", this.$t("can_not_save"), this.$t("please_check_value_exchange_rate_again_at_month_" + row.MONTH_D));
          return false;
        }
      }
      return true;
    },

    async initHeaderList(){
      this.headerList.grdSearch =
      [
        {
          dataField: "YYYY",
          caption: this.$t("year"),
          allowEditing: false,
        },
        {
          dataField: "TRANS_CCY",
          caption: this.$t("trans_ccy"),
          allowEditing: false,
        },
        {
          dataField: "CCY",
          caption: this.$t("plan_ccy"),
          allowEditing: false,
        },
        {
          dataField: "CCY_UNIT",
          caption: this.$t("plan_ccy_unit"),
          allowEditing: false,
        },
      ];
      this.headerList.grdDetail =
      [
        {
          dataField: "YYYY",
          caption: this.$t("year"),
          allowEditing: false,
        },
        {
          dataField: "MONTH_D",
          caption: this.$t("month"),
          lookup: {
            dataSource: [{CODE: "00", NAME: "00"}, {CODE: "01", NAME: "01"}, {CODE: "02", NAME: "02"}, {CODE: "03", NAME: "03"}, {CODE: "04", NAME: "04"}, {CODE: "05", NAME: "05"}, {CODE: "06", NAME: "06"}, {CODE: "07", NAME: "07"}, {CODE: "08", NAME: "08"}, {CODE: "09", NAME: "09"}, {CODE: "10", NAME: "10"}, {CODE: "11", NAME: "11"}, {CODE: "12", NAME: "12"}],
            valueExpr: 'CODE',
            displayExpr: 'NAME'
          },
        },
        {
          dataField: "TRANS_CCY",
          caption: this.$t("trans_ccy"),
          allowEditing: false,
        },
        {
          dataField: "PLAN_CCY",
          caption: this.$t("plan_ccy"),
          allowEditing: false,
        },
        {
          dataField: "EX_RATE_TO",
          caption: this.$t("exchange_rate"),
          dataType: "number",
          formatFloat: 5,
        },
        {
          dataField: "APPLY_DT",
          caption: this.$t("apply_date"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT
        },
      ];
    },

    async initDataList(){
      const commoncode = await this._getCommonCode2(["LGCM0100"], this.user.TCO_COMPANY_PK);
      this.dataMasterList.transCCYList = commoncode[0];//LGCM0100
      this.dataMasterList.ccyList = commoncode[0];//LGCM0100
    },

    async initModel(){
      this.modelMaster._rowstatus = "i";
      this.modelMaster.PK = null;
      this.modelMaster.YYYY = new Date().toISOString().substr(0, 4);
      this.modelMaster.CCY_UNIT = 1000000;
      this.modelMaster.TRANS_CCY = "VND";
      this.modelMaster.CCY = "VND";
      this.modelMaster.DEFAULT_EX_RATE = 0;
      this.modelMaster.DESCRIPTION = null;
      this.$refs.grdDetail.Clear();
      this.$refs.grdDetail.addRowStruct({
        PK: null,
        TLG_BPG_PLAN_CCY_PK: this.modelMaster.PK,
        YYYY: this.modelMaster.YYYY,
        MONTH_D: "00",
        TRANS_CCY: this.modelMaster.TRANS_CCY,
        PLAN_CCY: this.modelMaster.CCY,
        EX_RATE_FROM: 1,
        EX_RATE_TO: null,
        APPLY_DT: new Date().toISOString().substr(0, 10).replaceAll("-",""),
        DEFAULT_YN: "Y",
      });
    },
  },
};
</script>