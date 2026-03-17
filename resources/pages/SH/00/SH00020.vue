<template>
  <base-wrapper :height="formContainerHeight">
    <v-container fluid class="px-1 py-0" v-resize="onResize">
      <v-row dense align="stretch" justify="space-between">
        <v-col cols="4">
          <v-card outlined tile>
            <v-container fluid class="pa-1">
              <v-row dense align="stretch" justify="space-between">
                <v-col cols="12">
                  <BaseSelect :label="$t('factory')" :lstData="factoryList" v-model="selectedFactory" item-value="CODE" item-text="NAME" />
                </v-col>
                <v-col cols="12">
                  <BaseSelect :label="$t('group')" :lstData="groupList" v-model="selectedGroup" item-value="PK" item-text="TEXT" :text_all="$t('all')" />
                </v-col>
                <v-col cols="12">
                  <BaseSelect :label="$t('size')" :lstData="sizeList" v-model="selectedSize" item-value="CODE" item-text="CODE_NM" :text_all="$t('all')" key_all="ALL" />
                </v-col>
                <v-col cols="12">
                  <div class="d-flex align-center justify-space-between w-100">
                    <v-sheet tile width="50%" class="d-flex align-center">
                      <BaseInput class="w-100" :label="$t('color')" v-model="searchColorCap" />
                    </v-sheet>
                    <div class="mx-2"></div>
                    <v-sheet tile width="50%" class="d-flex align-center">
                      <BaseInput class="w-100" :label="$t('color')" v-model="searchColorBody" />
                    </v-sheet>
                  </div>
                </v-col>
                <v-col cols="12">
                  <BaseInput :label="$t('item')" v-model="searchItem" />
                </v-col>
                <v-col cols="12">
                  <div class="d-flex align-center justify-space-between">
                    <BaseCheckbox :label="$t('active')" true-value="Y" false-value="N" v-model="activeYN" />
                    <v-spacer></v-spacer>
                    <GwRadioGroup row :items="radioGroupsDom" v-model="selectedDomYN" />
                    <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="search" />
                  </div>
                </v-col>
                <v-col cols="12">
                  <DataGridView 
                    select_mode="Single" 
                    ref="dataGrid" 
                    :max_height="gridHeight" 
                    sel_procedure="SP_SEL_SH00020_NOCACHE" 
                    :filter_paras="[ selectedGroup, selectedSize, searchColorCap, searchColorBody, searchItem, activeYN, selectedDomYN, selectedFactory ]" 
                    :header="headers"
                    @cellClick="getMaster"
                  />
                </v-col>
              </v-row>
            </v-container>
          </v-card>
        </v-col>
        <v-col cols="8">
          <v-card outlined tile :height="formContainerHeight-10" style="overflow-y: hidden">
            <div class="d-flex align-center justify-end w-100">
              <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" @onclick="onBtnClick('add')" />
              <BaseButton btn_type="icon" icon_type="delete" :btn_text="$t('delete')" @onclick="onBtnClick('confirmDelete')" />
              <BaseButton btn_type="icon" icon_type="save" :btn_text="$t('save')" @onclick="onBtnClick('save')" />
            </div>
            <v-card flat tile class="overflow-y-overlay" :height="formContainerHeight-20">
              <v-container fluid class="px-1 py-0">
                <v-row dense align="stretch" justify="space-between">
                  <v-col lg="8" cols="12">
                    <v-container fluid class="pa-0">
                      <v-row dense align="center" justify="space-between">
                        <v-col cols="12">
                          <BaseSelect :label="$t('company')" :lstData="companyList" v-model="masterData.TCO_COMPANY_PK" item-value="PK" item-text="TEXT" />
                        </v-col>
                        <v-col cols="12">
                          <BaseSelect :label="$t('plant')" :lstData="factoryList" v-model="masterData.TCO_BUSPLACE_PK_1" item-value="CODE" item-text="NAME" />
                        </v-col>
                        <v-col cols="12">
                          <BaseSelect :label="$t('matl_type')" :lstData="matlTypeList" v-model="masterData.MAT_DIV" item-value="CODE" item-text="NAME" />
                        </v-col>
                        <v-col cols="12">
                          <BaseInput readonly mandatory :label="$t('item_code')" v-model="masterData.ITEM_CODE" />
                        </v-col>
                        <v-col cols="12">
                          <BaseInput mandatory :label="$t('item_name')" v-model="masterData.ITEM_NAME" />
                        </v-col>
                        <v-col cols="12">
                          <BaseInput :label="$t('local_name')" v-model="masterData.ITEM_LNAME" />
                        </v-col>
                        <v-col cols="12">
                          <BaseInput :label="$t('foreign_name')" v-model="masterData.ITEM_FNAME" />
                        </v-col>
                        <v-col cols="12">
                          <BaseInput :label="$t('product_name')" v-model="masterData.PRODUCT_NAME" />
                        </v-col>
                        <v-col cols="12">
                          <BaseSelect :label="$t('prod_type')" :lstData="groupList" v-model="masterData.TCO_ITEMGRP_PK" item-value="PK" item-text="TEXT" />
                        </v-col>
                        <v-col cols="12">
                          <div class="d-flex align-center justify-space-between w-100">
                            <v-sheet tile class="d-flex align-center" width="50%">
                              <BaseInput class="w-100" :label="$t('spec')" v-model="masterData.SPEC" />
                            </v-sheet>
                            <div class="mx-2"></div>
                            <v-sheet tile class="d-flex align-center" width="50%">
                              <BaseSelect readonly :label="$t('nation')" :lstData="nationList" v-model="masterData.NATION" item-value="COUNTRY_NO" item-text="COUNTRY_NM" />
                            </v-sheet>
                          </div>
                        </v-col>
                        <v-col cols="12">
                          <BaseInput readonly mandatory :label="$t('partner')" v-model="partnerDisplay" @dblClick="$refs.partnerDialog.dialogIsShow = true" />
                        </v-col>
                      </v-row>
                    </v-container>
                  </v-col>
                  <v-col lg="4" cols="12">
                    <v-container fluid class="fill-height pa-0">
                      <v-row dense align-content="stretch" justify="space-between" class="h-100">
                        <v-col cols="12" class="text-center">
                          <BasePhoto v-model="masterData.TCO_ITEMPHOTO_PK" :table_name="'TC_FSBINARY'" ref="photo"></BasePhoto>
                        </v-col>
                        <v-col cols="12" class="text-right">
                          <BaseCheckbox :label="$t('active')" true-value="Y" false-value="N" v-model="masterData.USE_YN" />
                        </v-col>
                        <v-col cols="12">
                          <BaseInput :label="$t('old_code')" v-model="masterData.OLD_MAT_CODE" />
                        </v-col>
                        <v-col cols="12">
                          <BaseDatePicker :label="$t('create_dt')" v-model="masterData.CRT_DT" />
                        </v-col>
                      </v-row>
                    </v-container>
                  </v-col>
                </v-row>
                <v-divider class="mb-1"></v-divider>
                <v-row dense align="center" justify="space-between">
                  <v-col lg="4" cols="12">
                    <BaseSelect :label="$t('uom')" :lstData="uomList" v-model="masterData.UOM" item-value="CODE" item-text="NAME" />
                  </v-col>
                  <v-col lg="4" cols="12">
                    <BaseSelect :label="$t('size')" :lstData="sizeList" v-model="masterData.SIZE_CODE" item-value="CODE" item-text="CODE_NM" />
                  </v-col>
                  <v-col lg="4" cols="12">
                    <BaseSelect :label="$t('pharmaceutical')" :lstData="pharmaceuticalList" v-model="masterData.PHARMACEUTICAL" item-value="CODE" item-text="NAME" />
                  </v-col>
                  <v-col lg="4" cols="12">
                    <BaseInput number :label="$t('unit_qty')" v-model="masterData.UNIT_QTY" precision="0" />
                  </v-col>
                  <v-col lg="4" cols="12">
                    <BaseInput number :label="$t('expiry_dt')" v-model="masterData.SHELFLIFE_DAYS" precision="0" />
                  </v-col>
                  <v-col lg="4" cols="12">
                    <BaseDatePicker :label="$t('initial_trans_dt')" v-model="masterData.INITIAL_DT" />
                  </v-col>
                  <v-col lg="4" cols="12">
                    <BaseInput number :label="$t('initial_price')" v-model="masterData.INITIAL_PRICE" precision="0" />
                  </v-col>
                  <v-col lg="4" cols="12">
                    <BaseSelect :label="$t('sale_type')" :lstData="saleTypeList" v-model="masterData.SALE_TYPE" item-value="CODE" item-text="NAME" />
                  </v-col>
                  <v-col lg="4" cols="12">
                    <BaseDatePicker :label="$t('last_trans_dt')" v-model="masterData.LAST_TRANS_DT" />
                  </v-col>
                  <v-col lg="4" cols="12">
                    <BaseInput number :label="$t('last_price')" v-model="masterData.LAST_PRICE" precision="0" />
                  </v-col>
                  <v-col lg="4" cols="12">
                    <BaseSelect :label="$t('gelatin_type')" :lstData="blendingTypeList" v-model="masterData.BLENDING_TYPE" item-value="CODE" item-text="CODE_NM" />
                  </v-col>
                  <v-col lg="4" cols="12">
                    <BaseInput readonly :label="$t('charger')" v-model="masterData.FULL_NAME" @dblClick="$refs.employeeDialog.dialogIsShow = true" />
                  </v-col>
                  <v-col lg="4" cols="12">
                    <BaseSelect :label="$t('packing_method')" :lstData="packingMethodList" v-model="masterData.PACKING_METHOD" item-value="CODE" item-text="NAME" />
                  </v-col>
                  <v-col lg="4" cols="12">
                    <BaseInput mandatory :label="$t('acc_code')" v-model="masterData.AC_CD" @dblClick="$refs.accountDialog.dialogIsShow = true" />
                  </v-col>
                  <v-col lg="4" cols="12">
                    <BaseInput mandatory :label="$t('hs_code')" v-model="masterData.HS_CODE" @dblClick="$refs.hsCodeDialog.dialogIsShow = true" />
                  </v-col>
                </v-row>
                <v-divider class="mt-1"></v-divider>
                <v-row dense align="stretch" justify="space-between">
                  <v-col lg="4" cols="12">
                    <v-sheet class="d-flex flex-column justify-center" width="100%">
                      <span class="font-weight-bold text-uppercase">{{$t('capsule')}}</span>
                      <v-sheet tile color="blue lighten-3" class="d-flex align-center justify-center" width="100%">
                        <v-container fluid class="pa-0 fill-height">
                          <v-row no-gutters align="stretch" justify="center">
                            <v-col cols="12">
                              <v-container fluid class="pa-0">
                                <v-row dense align="center" justify="center">
                                  <v-col cols="12" class="text-center">
                                    <span class="font-weight-bold text-uppercase text-center">{{$t('color')}}</span>
                                  </v-col>
                                  <v-col cols="6">
                                    <BaseInput mandatory :label="$t('cap')" v-model="masterData.COLOR_CODE_1" @dblClick="openCapColorDialog('color', 'cap')" />
                                  </v-col>
                                  <v-col cols="6">
                                    <BaseInput mandatory :label="$t('cap')" v-model="masterData.CAP_COLOR_NAME" @dblClick="openCapColorDialog('color', 'cap')" />
                                  </v-col>
                                  <v-col cols="6">
                                    <BaseInput mandatory :label="$t('body')" v-model="masterData.COLOR_CODE_2" @dblClick="openCapColorDialog('color', 'body')" />
                                  </v-col>
                                  <v-col cols="6">
                                    <BaseInput mandatory :label="$t('body')" v-model="masterData.BODY_COLOR_NAME" @dblClick="openCapColorDialog('color', 'body')" />
                                  </v-col>
                                </v-row>
                              </v-container>
                            </v-col>
                          </v-row>
                        </v-container>
                      </v-sheet>
                    </v-sheet>
                  </v-col>
                  <v-col lg="8" cols="12">
                    <v-sheet tile class="d-flex flex-column justify-center" width="100%">
                      <div class="d-flex align-center justify-space-between">
                        <span class="font-weight-bold text-uppercase">{{$t('print')}}</span>
                        <v-spacer></v-spacer>
                        <GwRadioGroup row :items="radioGroupsPrintUnprint" v-model="masterData.PRINT_YN" @input="onChangePrintYN" />
                      </div>
                      <v-sheet tile color="blue lighten-3" class="d-flex align-center justify-center" width="100%">
                        <v-container fluid class="pa-0">
                          <v-row no-gutters align="center" justify="center">
                            <v-col cols="3">
                              <v-container fluid class="px-1 py-0">
                                <v-row dense align="center" justify="space-between">
                                  <v-col cols="12" class="text-center">
                                    <span class="font-weight-bold text-uppercase">{{$t('type')}}</span>
                                  </v-col>
                                  <v-col cols="12">
                                    <BaseSelect :label="$t('cap')" :lstData="capBodyPrintType" v-model="masterData.CAP_PRINT_TYPE" item-value="CODE" item-text="CODE_NM" @change="onPrintTypeChange" />
                                  </v-col>
                                  <v-col cols="12">
                                    <BaseSelect :label="$t('body')" :lstData="capBodyPrintType" v-model="masterData.BODY_PRINT_TYPE" item-value="CODE" item-text="CODE_NM" @change="onPrintTypeChange" />
                                  </v-col>
                                </v-row>
                              </v-container>
                            </v-col>
                            <v-col cols="3">
                              <v-container fluid class="px-1 py-0">
                                <v-row dense align="center" justify="space-between">
                                  <v-col cols="12" class="text-center">
                                    <span class="font-weight-bold text-uppercase">{{$t('character')}}</span>
                                  </v-col>
                                  <v-col cols="12">
                                    <BaseInput :label="$t('cap')" v-model="masterData.CAP_CHAR" />
                                  </v-col>
                                  <v-col cols="12">
                                    <BaseInput :label="$t('body')" v-model="masterData.BODY_CHAR" />
                                  </v-col>
                                </v-row>
                              </v-container>
                            </v-col>
                            <v-col cols="6">
                              <v-container fluid class="px-1 py-0">
                                <v-row dense align="center" justify="space-between">
                                  <v-col cols="12" class="text-center">
                                    <span class="font-weight-bold text-uppercase">{{$t('print_ink')}}</span>
                                  </v-col>
                                  <v-col cols="6">
                                    <BaseInput mandatory :label="$t('cap')" v-model="masterData.CAP_PRINT_COL" @dblClick="openCapColorDialog('print-ink', 'cap')" />
                                  </v-col>
                                  <v-col cols="6">
                                    <BaseInput mandatory :label="$t('cap')" v-model="masterData.CAP_PRINT_COL_DESC" @dblClick="openCapColorDialog('print-ink', 'cap')" />
                                  </v-col>
                                  <v-col cols="6">
                                    <BaseInput mandatory :label="$t('body')" v-model="masterData.BODY_PRINT_COL" @dblClick="openCapColorDialog('print-ink','body')" />
                                  </v-col>
                                  <v-col cols="6">
                                    <BaseInput mandatory :label="$t('body')" v-model="masterData.BODY_PRINT_COL_DESC" @dblClick="openCapColorDialog('print-ink', 'body')" />
                                  </v-col>
                                </v-row>
                              </v-container>
                            </v-col>
                          </v-row>
                        </v-container>
                      </v-sheet>
                    </v-sheet>
                  </v-col>
                  <v-col cols="12">
                    <BaseTextarea :label="$t('remarks')" rows="4" v-model="masterData.REMARKS" />
                  </v-col>
                </v-row>
              </v-container>
            </v-card>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
    <partner-dialog ref="partnerDialog" @callBackData="handleReturnedPartner" />
    <employee-dialog ref="employeeDialog" @callBackData="handleReturnedEmployee" />
    <account-dialog ref="accountDialog" @returnAccountInfo="handleReturnedAccCode" />
    <hs-code-dialog ref="hsCodeDialog" @callBackData="handleReturnedHsCode" />
    <confirm-dialog ref="confirmDialog" @onConfirm="onBtnClick('delete')" />
    <cap-color-dialog ref="capColorDialog" :formHeight="formContainerHeight" :plantList="factoryList" @callBackData="handleReturnedColor" />
  </base-wrapper>
</template>

<script>
export default {
  layout: "default",
  middleaware: "user",

  components: {
    PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
    EmployeeDialog: () => import("@/components/dialog/EmployeeDialog"),
    AccountDialog: () => import("@/components/dialog/AccountDialog"),
    HsCodeDialog: () => import("@/components/dialog/HsCodeDialog"),
    ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    CapColorDialog: () => import("@/components/part/SH/00/SH00020/CapColorDialog")
  },

  data:()=>({
    factoryList: [],
    selectedFactory: "",
    groupList: [],
    selectedGroup: "",
    sizeList: [],
    selectedSize: "",
    searchColorCap: "",
    searchColorBody: "",
    searchItem: "",
    activeYN: "Y",
    selectedDomYN: "Y",

    companyList: [],
    matlTypeList: [],
    nationList: [],
    uomList: [],
    pharmaceuticalList: [],
    blendingTypeList: [],
    packingMethodList: [],
    capBodyPrintType: [],
    saleTypeList: [],

    masterData: {},

    capColorType: "",
    colorPosition: ""
  }),

  async created() {
    this.initMaster();
    await this.getDataList();
  },

  computed: {
    user() { return this.$store.getters["auth/user"] },
    partnerDisplay: {
      get() {
        if(!this.masterData.PARTNER_ID || !this.masterData.PARTNER_NAME) {
          return "";
        }
        return `${this.masterData.PARTNER_ID} - ${this.masterData.PARTNER_NAME}`;
      },
      set(newValue) {
        
      }
    },
    radioGroupsDom() {
      return [
        { value: 'Y', text: this.$t('DOM') },
        { value: 'N', text: this.$t('EXP') }
      ]
    },
    radioGroupsPrintUnprint() {
      return [
        { value: "Y", text: this.$t('printed') },
        { value: "N", text: this.$t('unprinted') }
      ]
    },
    gridHeight() {
      return Math.floor((this.formContainerHeight*70)/100);
    },
    headers() {
      return [
        {
          dataField: "ITEM_CODE",
          caption: this.$t('code'),
          allowEditing: false
        },
        {
          dataField: "ITEM_NAME",
          caption: this.$t('name'),
          allowEditing: false
        }
      ]
    }
  },

  watch: {
    selectedFactory(val) {
      if(val) {
        this.getCodeByPlant(val);
        this.selectedSize = "";
      }
    }
  },

  methods: {
    async getDataList() {
      this.companyList = await this._getCompany();
      this.uomList = await this._getUOM();

      this.factoryList = [...await this._getDataList("lg_sel_tco_busplace_factory", ["", "F1,F2"])];
      this.groupList = [...await this._getDataList("SP_SEL_SH00020_LST_GRP")]; // = prod group
      this.nationList = [...await this._getDataList("SP_SEL_NATION_LIST", [""])];

      const commoncode = await this._getCommonCode2([ 'LGMF0081', 'LGMF0080', 'LGMF0100', 'LGMF0090' ]);
      this.matlTypeList = commoncode[0] ? [...commoncode[0]] : [];
      this.pharmaceuticalList = commoncode[1] ? [...commoncode[1]] : [];
      this.packingMethodList = commoncode[2] ? [...commoncode[2]] : [];
      this.saleTypeList = commoncode[3] ? [...commoncode[3]] : [];
    },

    async getCodeByPlant(factory) {
      this.sizeList = [...await this._getDataList("LG_SEL_LG_CODE_BY_PLANT", ["LGMF0020", factory])];
      this.blendingTypeList = [...await this._getDataList("LG_SEL_LG_CODE_BY_PLANT", ["LGMF0030", factory])];
      this.capBodyPrintType = [...await this._getDataList("LG_SEL_LG_CODE_BY_PLANT", ["LGMF0070", factory])];
    },

    handleReturnedPartner(data) {
      this.masterData.TCO_BUSPARTNER_PK = data.PK;
      this.masterData.PARTNER_ID = data.PARTNER_ID;
      this.masterData.PARTNER_NAME = data.PARTNER_NAME;
    },

    handleReturnedEmployee(data) {
      this.masterData.CHARGER_PK = data.PK;
      this.masterData.FULL_NAME = data.FULL_NAME;
    },

    handleReturnedAccCode(data) {
      this.masterData.TAC_ABACCTCODE_PK = data.PK
      this.masterData.AC_CD = data.AC_CD;
    },

    handleReturnedHsCode({ PK, HS_CODE }) {
      this.masterData.TCO_HSCODE_PK = PK;
      this.masterData.HS_CODE = HS_CODE;
    },

    openCapColorDialog(type, position) {
      this.capColorType = type;
      this.colorPosition = position;
      this.$refs.capColorDialog.dialogIsShow = true;
    },

    handleReturnedColor(data) {
      const { PK, COLOR_CODE, COLOR_LOCAL_NAME } = data;
      if(this.capColorType === "color") {
        if(this.colorPosition === "cap") {
          this.masterData.CAP_COLOR_PK = PK;
          this.masterData.COLOR_CODE_1 = COLOR_CODE;
          this.masterData.CAP_COLOR_NAME = COLOR_LOCAL_NAME;
        } else {
          this.masterData.BODY_COLOR_PK = PK;
          this.masterData.COLOR_CODE_2 = COLOR_CODE;
          this.masterData.BODY_COLOR_NAME = COLOR_LOCAL_NAME;
        }
      } else {
        if(this.colorPosition === "cap") {
          this.masterData.CAP_PRINT_COL = COLOR_CODE;
          this.masterData.CAP_PRINT_COL_DESC = COLOR_LOCAL_NAME;
        } else {
          this.masterData.BODY_PRINT_COL = COLOR_CODE;
          this.masterData.BODY_PRINT_COL_DESC = COLOR_LOCAL_NAME;
        }
      }
    },

    onChangePrintYN(value) {
      switch (value) {
        case "Y":
          this.masterData.CAP_PRINT_TYPE = "";
          this.masterData.BODY_PRINT_TYPE = ""
          break;
        case "N":
          if(this.selectedFactory === '1') {
            this.masterData.CAP_PRINT_TYPE = '001';
            this.masterData.BODY_PRINT_TYPE = '001';
            this.masterData.CAP_CHAR = "";
            this.masterData.BODY_CHAR = "";
          } else {
            this.masterData.CAP_PRINT_TYPE = '201';
            this.masterData.BODY_PRINT_TYPE = '201';
            this.masterData.CAP_CHAR = "";
            this.masterData.BODY_CHAR = "";
          }
          break;
        default:
          break;
      }
    },

    onPrintTypeChange(value) {
      if(value === '001' || value === '201') {
        this.masterData.PRINT_YN = "N"
      }
      else {
        this.masterData.PRINT_YN = "Y"
      }
    },

    search() {
      this.$refs.dataGrid.loadData();
    },

    initMaster() {
      const params = [
        "PK",
        "TCO_COMPANY_PK",
        "TCO_ITEMGRP_PK",
        "ITEM_CODE",
        "ITEM_NAME",
        "ITEM_LNAME",
        "ITEM_FNAME",
        "MAT_DIV",
        "SPEC",
        "NATION",
        "OLD_MAT_CODE",
        "TCO_BUSPARTNER_PK",
        "PARTNER_ID",
        "PARTNER_NAME",
        "CRT_DT",
        "UOM",
        "SIZE_CODE",
        "PHARMACEUTICAL",
        "UNIT_QTY",
        "SHELFLIFE_DAYS",
        "INITIAL_DT",
        "INITIAL_PRICE",
        "SALE_TYPE",
        "LAST_TRANS_DT",
        "LAST_PRICE",
        "USE_YN",
        "CHARGER_PK",
        "FULL_NAME",
        "PACKING_METHOD",
        "TCO_HSCODE_PK",
        "HS_CODE",
        "CAP_COLOR_PK",
        "COLOR_CODE_1",
        "CAP_COLOR_NAME",
        "CAP_PRINT_TYPE",
        "CAP_CHAR",
        "CAP_PRINT_COL",
        "CAP_PRINT_COL_DESC",
        "BODY_COLOR_PK",
        "COLOR_CODE_2",
        "BODY_COLOR_NAME",
        "BODY_PRINT_TYPE",
        "BODY_CHAR",
        "BODY_PRINT_COL",
        "BODY_PRINT_COL_DESC",
        "PRINT_YN",
        "TCO_ITEMPHOTO_PK",
        "BLENDING_TYPE",
        "PRODUCT_NAME",
        "REMARKS",
        "TAC_ABACCTCODE_PK",
        "AC_CD",
        "TCO_BUSPLACE_PK_2",
        "TCO_BUSPLACE_PK_3",
        "TCO_BUSPLACE_PK_1"
      ];
      const defaultMaster = {
        TCO_COMPANY_PK: 1,
        TCO_BUSPLACE_PK_1: 1,
        MAT_DIV: "001",
        ITEM_CODE: "**New Item Code**",
        TCO_ITEMGRP_PK: 3765,
        NATION: "056",
        UOM: "KG",
        SIZE_CODE: "100",
        PHARMACEUTICAL: "900",
        BLENDING_TYPE: "20",
        PACKING_METHOD: "995",
        CAP_PRINT_TYPE: "001",
        BODY_PRINT_TYPE: "001",
        USE_YN: "Y",
        PRINT_YN: "N",
        CHARGER_PK: this.user.THR_ABEMP_PK,
        FULL_NAME: this.user.USER_NAME
      }
      this.masterData = { ...this._initObject(params), ...defaultMaster };
    },

    onBtnClick(type) {
      switch (type) {
        case "add":
          this.initMaster();
          break;
        case "save":
          this.dsoMaster("update", this.masterData)
          break;
        case "confirmDelete":
          if(this.masterData._rowstatus === "u") {
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_delete"), "warning", false);
          }
          break;
        case "delete":
          this.masterData._rowstatus = "d";
          this.dsoMaster("update", this.masterData);
          break;
        default:
          break;
      }
    },

    async getMaster({data}) {
      await this.dsoMaster("select", data);
    },

    async dsoMaster(action, {PK}) {
      await this._dsoCall({
        type: "control",
        selpro: "SP_SEL_SH00020_M_NOCACHE",
        updpro: "SP_UPD_SH00020_M",
        para: [ PK ],
        elname: [
          "_rowstatus",
          "PK",
          "TCO_COMPANY_PK",
          "TCO_ITEMGRP_PK",
          "ITEM_CODE",
          "ITEM_NAME",
          "ITEM_LNAME",
          "ITEM_FNAME",
          "MAT_DIV",
          "SPEC",
          "NATION",
          "OLD_MAT_CODE",
          "TCO_BUSPARTNER_PK",
          "PARTNER_ID",
          "PARTNER_NAME",
          "CRT_DT",
          "UOM",
          "SIZE_CODE",
          "PHARMACEUTICAL",
          "UNIT_QTY",
          "SHELFLIFE_DAYS",
          "INITIAL_DT",
          "INITIAL_PRICE",
          "SALE_TYPE",
          "LAST_TRANS_DT",
          "LAST_PRICE",
          "USE_YN",
          "CHARGER_PK",
          "PACKING_METHOD",
          "TCO_HSCODE_PK",
          "HS_CODE",
          "CAP_COLOR_PK",
          "COLOR_CODE_1",
          "CAP_COLOR_NAME",
          "CAP_PRINT_TYPE",
          "CAP_CHAR",
          "CAP_PRINT_COL",
          "CAP_PRINT_COL_DESC",
          "BODY_COLOR_PK",
          "COLOR_CODE_2",
          "BODY_COLOR_NAME",
          "BODY_PRINT_TYPE",
          "BODY_CHAR",
          "BODY_PRINT_COL",
          "BODY_PRINT_COL_DESC",
          "PRINT_YN",
          "TCO_ITEMPHOTO_PK",
          "BLENDING_TYPE",
          "PRODUCT_NAME",
          "REMARKS",
          "TCO_BUSPLACE_PK_1"
        ],
        data: this.masterData,
      }, action, action === "select" ? false : true).then((result) => {
        switch (action) {
          case "select":
            this.masterData = result ? {...result, _rowstatus: "u" } : {};
            break;
          case "update":
            this.masterData = result ? {...result, _rowstatus: "u" } : {};
            this.searchItem = this.masterData.ITEM_CODE;
            this.search();
            break;
          default:
            break;
        }
      })
    }
  }
}
</script>