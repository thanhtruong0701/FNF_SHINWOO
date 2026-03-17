<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-1" dense>
    <v-col md="2">
      <BaseDatePicker v-model="modelVal.RELEASE_FROM_DATE" :label="$t('release_from_date')" today />
    </v-col>
    <v-col md="2">
      <BaseDatePicker v-model="modelVal.RELEASE_TO_DATE" :label="$t('release_to_date')" today />
    </v-col>
    <v-col md="2">
      <BaseSelect :label="$t('req_type')" v-model="modelVal.REQ_TYPE" :lstData="dataList.reqTypeList" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
    </v-col>
    <v-col md="2">
      <BaseSelect :label="$t('status')" v-model="modelVal.STATUS" :lstData="dataList.statusList" item-text="NAME" item-value="CODE" :text_all="$t('all')" />
    </v-col>
    <v-col md="2">
      <BaseSelect :label="$t('plant')" v-model="modelVal.TCO_BUSPLACE_PK" :lstData="dataList.plantList" item-text="NM" item-value="PK" />
    </v-col>
    <v-col md="2" class="d-flex justify-center">
      <BaseCheckbox :label="$t('un_complete')" v-model="modelVal.UN_COMPLETE_YN" true-value="Y" false-value="N"/>
    </v-col>
  </v-row>
  <v-row class="pt-1" dense>
    <v-col md="2">
      <BaseInput :label="$t('customer')" v-model="modelVal.CUSTOMER" :placeholder="$t('doubleclick_to_get_data')" @dblClick="onClick('popCustomer')">
        <template v-slot:append>
          <div class="d-flex">
            <BaseIcon icon_size icon_type="popup" @click="onClick('popCustomer')" class="mr-2" />
            <BaseIcon icon_size icon_type="reset" @click="onClick('resetCustomer')" />
          </div>
        </template>
      </BaseInput>
    </v-col>
    <v-col md="2">
      <BaseSelect :label="$t('nation')" v-model="modelVal.NATION" :lstData="dataList.nationList" item-text="NM" item-value="CODE" :text_all="$t('all')"/>
    </v-col>
    <v-col md="2">
      <BaseSelect :label="$t('size')" v-model="modelVal.SIZE" :lstData="dataList.sizeList" item-text="NAME" item-value="CODE" :text_all="$t('all')"/>
    </v-col>
    <v-col md="2">
      <BaseInput :label="$t('serial_no')" v-model="modelVal.SERIAL_NO"/>
    </v-col>
    <v-col md="2">
      <BaseSelect :label="$t('type')" v-model="modelVal.TYPE" :lstData="dataList.typeList" item-text="NAME" item-value="CODE"/>
    </v-col>
    <v-col md="2" class="d-flex justify-center">
      <BaseButton btn_type="icon" icon_type="search" @onclick="onClick('search')" :disabled="isProcessing"/>
      <BaseButton btn_type="icon" icon_type="excel" @onclick="onClick('excel')" :disabled="isProcessing"/>
    </v-col>
  </v-row>
  <v-row class="pt-1" dense>
    <v-col md="12">
      <DataGridView
        ref="grdData"
        :max_height="740"
        :header="headerList.grdData"
        sel_procedure="SP_SEL_SH10140_NOCACHE"
        :filter_paras="[
          modelVal.RELEASE_FROM_DATE,
          modelVal.RELEASE_TO_DATE,
          modelVal.REQ_TYPE,
          modelVal.STATUS,
          modelVal.TCO_BUSPLACE_PK,
          modelVal.UN_COMPLETE_YN,
          modelVal.CUSTOMER,
          modelVal.NATION,
          modelVal.SIZE,
          modelVal.SERIAL_NO,
          modelVal.TYPE,
        ]"
      />
      </v-col>
    </v-row>
    <PartnerDialog ref="refCustomer" @callBackData="callBackCustomer" />
</v-container>
</template>

<script>
export default {
  layout: "default",
  middleware: "user",

  components: {
    PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
  },
  data: () => ({
    isShowLeft: true,
    headerList:{
      grdData: [],
    },
    dataList:{
      reqTypeList: [],
      statusList: [],
      plantList: [],
      nationList: [],
      sizeList: [],
      typeList: [],
    },
    modelVal: {
      RELEASE_FROM_DATE: null,
      RELEASE_TO_DATE: null,
      REQ_TYPE: null,
      STATUS: null,
      TCO_BUSPLACE_PK: null,
      UN_COMPLETE_YN: null,
      CUSTOMER: null,
      NATION: null,
      SIZE: null,
      SERIAL_NO: null,
      TYPE: null,
    },
  }),
  async created() {
    await this.initDataList();
    await this.initHeaderList();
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
          this.modelVal.CUSTOMER = null;
          break;
        case "search":
          this.$refs.grdData.loadData();
          break;
        case "excel":
          this.$refs.grdData.exportToExcelDefault();
          break;
      }
    },

    callBackCustomer(data){
      this.modelVal.CUSTOMER = data.PARTNER_NAME;
    },
    
    async initHeaderList(){
      this.headerList.grdData = 
      [
        {
          dataField: "REQ_DATE",
          caption: this.$t("req_date"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          allowEditing: false,
        },
        {
          dataField: "SERIAL_NO",
          caption: this.$t("serial_no"),
          allowEditing: false,
        },
        {
          dataField: "REQ_TYPE",
          caption: this.$t("req_type"),
          allowEditing: false,
        },
        {
          dataField: "SEND_DATE",
          caption: this.$t("send_date"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          allowEditing: false,
        },
        {
          dataField: "POSS_DT",
          caption: this.$t("poss_dt"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          allowEditing: false,
        },
        {
          dataField: "FINISH_DT",
          caption: this.$t("finish_dt"),
          dataType: "date",
          format: this.curLang.DATE_FORMAT,
          allowEditing: false,
        },
        {
          dataField: "STATUS",
          caption: this.$t("status"),
          allowEditing: false,
        },
        {
          dataField: "NATION",
          caption: this.$t("nation"),
          allowEditing: false,
        },
        {
          dataField: "CUSTOMER",
          caption: this.$t("customer"),
          allowEditing: false,
        },
        {
          dataField: "SIZE_NAME",
          caption: this.$t("size"),
          allowEditing: false,
        },
        {
          dataField: "QUANTITY",
          caption: this.$t("quantity"),
          dataType: "number",
          formatFloat: 0,
          allowEditing: false,
        },
        {
          dataField: "UNIT",
          caption: this.$t("unit"),
          allowEditing: false,
        },
        {
          dataField: "COLOR_CODE_CAP",
          caption: this.$t("color_code_cap"),
          allowEditing: false,
        },
        {
          dataField: "COLOR_NAME_CAP",
          caption: this.$t("color_name_cap"),
          allowEditing: false,
        },
        {
          dataField: "COLOR_CODE_BODY",
          caption: this.$t("color_code_body"),
          allowEditing: false,
        },
        {
          dataField: "COLOR_NAME_BODY",
          caption: this.$t("color_name_body"),
          allowEditing: false,
        },
        {
          dataField: "PRINT_TYPE_CAP",
          caption: this.$t("print_type_cap"),
          allowEditing: false,
        },
        {
          dataField: "PRINT_TYPE_BODY",
          caption: this.$t("print_type_body"),
          allowEditing: false,
        },
        {
          dataField: "TEXT_PRINT_CAP",
          caption: this.$t("text_print_cap"),
          allowEditing: false,
        },
        {
          dataField: "TEXT_PRINT_BODY",
          caption: this.$t("text_print_body"),
          allowEditing: false,
        },
        {
          dataField: "INK_CAP",
          caption: this.$t("ink_cap"),
          allowEditing: false,
        },
        {
          dataField: "INK_BODY",
          caption: this.$t("ink_body"),
          allowEditing: false,
        },
        {
          dataField: "DYE_COMP_TABLE",
          caption: this.$t("dye_comp_table"),
          allowEditing: false,
        },
        {
          dataField: "ARTWORK_REF_NO",
          caption: this.$t("artwork_ref_no"),
          allowEditing: false,
        },
        {
          dataField: "COA_REF_NO",
          caption: this.$t("coa_ref_no"),
          allowEditing: false,
        },
        {
          dataField: "TYPE_TEST",
          caption: this.$t("type_test"),
          allowEditing: false,
        },
        {
          dataField: "DESCRIPTION_2",
          caption: this.$t("description_2"),
          allowEditing: false,
        },
      ];
    },

    async initDataList(){
      const commoncode = await this._getCommonCode2(["LGMF0020"], this.user.TCO_COMPANY_PK);
      this.dataList.reqTypeList = [{CODE: 1, NAME: this.$t("color_matching")}, {CODE: 2, NAME: this.$t("artwork")}, {CODE: 3, NAME: this.$t("stock_sample")}, {CODE: 4, NAME: this.$t("color_matching_and_artwork")}, {CODE: 5, NAME: this.$t("produce_sample")}, {CODE: 6, NAME: this.$t("stock_and_roduce")}];
      this.dataList.statusList = [{CODE: "10", NAME: this.$t("waiting")}, {CODE: "20", NAME: this.$t("approved")}, {CODE: "30", NAME: this.$t("rejected")}, {CODE: "40", NAME: this.$t("received")}, {CODE: "50", NAME: this.$t("sent")}];
      this.dataList.plantList = await this._getDataList("SP_LST_SH10140_NOCACHE", ["PLANT"]);
      this.dataList.nationList = await this._getDataList("SP_LST_SH10140_NOCACHE", ["NATION"]);
      this.dataList.sizeList = commoncode[0];//LGMF0020
      this.dataList.typeList = [{CODE: "Y", NAME: this.$t("dom")}, {CODE: "N", NAME: this.$t("exp")}];
    },
  },
};
</script>
