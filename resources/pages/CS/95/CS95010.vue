<template>
	<v-container fluid class="pa-2" v-resize="onResize">
		<v-row dense>
			<v-col md="12">
				<BaseTabs @tabchanged="onChangeTab" ref="tabs">
          <BaseTab :name="$t('cbm_item')">
						<v-row align="center" justify="space-between" no-gutters>
              <v-col md="12">
                <v-card class="pa-2 py-0 rounded" outlined tile>
                  <v-row>
                    <v-col md="3" class="pt-3">
                      <BaseSelect :label="$t('company')" v-model="modelSearch.P_TCO_COMPANY_PK" :lstData="dataList.lstCompany1" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col md="1" class="pt-3">
                      <BaseSelect :label="$t('biz_center')" v-model="modelSearch.P_TCO_BUSPLACE_PK" :lstData="dataList.lstBizCenter1" item-text="TEXT" item-value="PK" />
                    </v-col>
                    <v-col md="1" class="pt-3">
                      <BaseDatePicker :label="$t('apply_from_from')" v-model="modelSearch.P_APPLY_FROM_FR" />
                    </v-col>
                    <v-col md="1" class="pt-3">
                      <BaseDatePicker :label="$t('apply_from_to')" v-model="modelSearch.P_APPLY_FROM_TO" />
                    </v-col>
                    <v-col md="1" class="pt-3">
                      <BaseDatePicker :label="$t('apply_to_from')" v-model="modelSearch.P_APPLY_TO_FR" />
                    </v-col>
                    <v-col md="1" class="pt-3">
                      <BaseDatePicker :label="$t('apply_to_to')" v-model="modelSearch.P_APPLY_TO_TO" />
                    </v-col>
										<v-col md="2" class="pt-3">
											<BaseSelect item-value="CODE" item-text="NAME" :label="$t('packing_type')" :lstData="dataList.lstPackingType1" v-model="modelSearch.P_PACKING_TYPE" disableSearch />
                    </v-col>
                  </v-row>
                  <v-row align="center" justify="space-between">
                    <v-col md="3" class="pt-0">
                      <BaseInput v-model="modelSearch.txtPartnerName01" :label="$t('consignor')" readonly @keyPressEnter="onClickButton('btnSearch')">
                        <template v-slot:append>
                          <BaseButton icon_type="reset" onlyIcon :disabled="false" @onclick="onClearDeliTo" />
                          <BaseButton icon_type="find" onlyIcon :disabled="false" @onclick="onClickLabel('CUSTOMER01')" />
                        </template>
                      </BaseInput>
                    </v-col>
                    <v-col md="3" class="pt-0">
                      <BaseSelect :label="$t('item_group')" v-model="modelSearch.P_TLG_IT_ITEMGRP_PK" :lstData="dataList.lstItemGroup01" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col md="2" class="pt-0">
                      <BaseInput v-model="modelSearch.P_ITEM_SEARCH" :label="$t('item')" @keyPressEnter="onClickButton('btnSearch')" />
                    </v-col>
                    <v-col md="2" class="pt-0">
                      <BaseSelect :label="$t('use_yn')" v-model="modelSearch.P_USE_YN" :lstData="dataList.lstYesNo1" item-text="NAME" item-value="CODE" />
                    </v-col>
                    <v-col md="2" class="pt-0">
                    </v-col>
                  </v-row>
                </v-card>
                <v-card class="pa-2 py-0 rounded" outlined tile>
                  <v-row >
                    <v-col md="2" class="pt-3">
                      <!-- <BaseSelect :label="$t('columns_set')" v-model="modelSet.lstColumns" :lstData="dataList.lstColumns" item-text="NAME" item-value="CODE" disableSearch /> -->
                    </v-col>
                    <v-col md="2" class="pt-3">
											<!-- <BaseInput v-model="modelSet.P_CBM" :label="$t('cbm')" @keyPressEnter="onClickButton('btnSearch')" v-show="chk1==1"/> -->
											<!-- <BaseSelect item-value="CODE" item-text="NAME" :label="$t('packing_type')" :lstData="dataList.lstPackingType1" v-model="modelSet.P_PACKING_TYPE" disableSearch v-show="chk1==4"/> -->
											<!-- <BaseInput v-model="modelSet.P_GROSS_WEIGHT" :label="$t('gross_weight')" @keyPressEnter="onClickButton('btnSearch')" v-show="chk1==5"/> -->
                      <!-- <BaseSelect :label="$t('use_yn')" v-model="modelSet.P_USE_YN" :lstData="dataList.lstYesNo2" item-text="NAME" item-value="CODE" disableSearch v-show="chk1==2"/> -->
											<!-- <BaseDatePicker :label="$t('apply_date')" v-model="modelSet.P_DATE_APPLY" default v-show="chk1==3"/> -->
											<!-- <BaseInput v-model="modelSet.P_REMARK" :label="$t('remark')" @keyPressEnter="onClickButton('btnSearch')" v-show="chk1==6"/> -->
                    </v-col>
                    <v-col md="1" class="pt-3">
                      <!-- <v-row justify="end" class="mr-1">
                        <BaseButton icon_type="move_down" :btn_text="$t('set_data')" :disabled="isProcessing" @onclick="onClickButton('btnSetData')" />
                      </v-row> -->
                    </v-col>
                    <v-col md="2" class="pt-3" align="center">
                      <i style="color:red; ">{{ $t('rows') }} : {{ this.returnRows }} </i>
                    </v-col>
                    <v-col offset-md="1" md="3" class="pt-3">
                      <v-row justify="end" class="mr-1">
                        <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')" />
                        <!-- <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="isProcessing" @onclick="onClickButton('btnAddNew')" /> -->
                        <!-- <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClickButton('btnSave')" /> -->
                        <!-- <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClickButton('btnDelete')" /> -->
                      </v-row>
                    </v-col>
                  </v-row>
                </v-card>
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" class="pa-0">
              <v-col cols="12" class="pt-0">
                <DataGridView column-resizing-mode="widget" ref="grdDetail01" sel_procedure="LG_SEL_CS95010_NOCACHE" upd_procedure="LG_UPD_CS95010" select_mode="Multiple" :auto_load="false" :max_height="limitHeight" @setDataSource="onAfterLoad" :filter_paras="filterPara1" :update_paras="['PK', 'TCO_COMPANY_PK', 'TCO_BUSPLACE_PK', 'PARTNER_ID', 'PARTNER_NAME', 'ITEM_CODE', 'ITEM_NAME', 'CBM','GROSS_WEIGHT', 'APPLY_FR_DT', 'APPLY_TO_DT', 'USE_YN', 'DESCRIPTION', 'TLG_IT_ITEM_PK', 'TCO_BUSPARTNER_PK','PACKING_TYPE']" :header="header1" />
              </v-col>
            </v-row>
          </BaseTab>
					<!--------------------------------------------------------------------------------------------------------------------------------------------------------------->
          <BaseTab :name="$t('cbm_truck')">
            <v-row dense>
							<v-col md="2">
								<BaseDatePicker :label="$t('from')" v-model="txtDateFr2" />
							</v-col>
							<v-col md="2">
								<BaseDatePicker :label="$t('to')" v-model="txtDateTo2" />
							</v-col>
							<v-col md="2">
								<BaseInput :label="$t('truck_type')" v-model="txtTruckType" @keyPressEnter="onClick01('search2')" />
							</v-col>
							<v-col md="2">
								<BaseSelect item-value="CODE" item-text="NAME" :label="$t('packing_type')" :lstData="dataList.lstPackingType2" v-model="txtPackingType2" disableSearch />
							</v-col>
							<v-col md="1">
								<BaseCheckbox :label="$t('use_yn')" true-value="Y" false-value="N" v-model="txtUseYN" />
							</v-col>
							<v-col md="3">
								<div class="d-flex justify-center">
									<BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClick01('search2')" />
									<BaseButton icon_type="add" :btn_text="$t('add')" :disabled="isProcessing" @onclick="onClick01('add2')" />
									<BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onClick01('del2')" />
									<BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onClick01('save2')" />
								</div>
							</v-col>
						</v-row>
						<v-row class="pt-2"></v-row>
						<!-- <v-row dense style="border: 2px solid gray;border-radius:10px;" class="pt-1 pb-1">
							<v-col md="2" class="pt-2 pl-6">
								<h4>SETTING INFO: </h4>
							</v-col>
							<v-col md="2">
								<BaseInput :label="$t('truck_type')" v-model="txtSetTruckType" @dblClick="onClick01('truck_type')">
									<template v-slot:append>
										<v-tooltip bottom>
											<template v-slot:activator="{ on }">
												<v-icon v-on="on" :color="currentTheme" @click="onClick01('set6')">mdi-arrow-down-bold-box</v-icon>
											</template>
										</v-tooltip>
									</template>
								</BaseInput>
							</v-col>
							<v-col md="2">
								<BaseInput :label="$t('packing_type')" v-model="txtSetPackingType2">
									<template v-slot:append>
										<v-tooltip bottom>
											<template v-slot:activator="{ on }">
												<v-icon v-on="on" :color="currentTheme" @click="onClick01('set7')">mdi-arrow-down-bold-box</v-icon>
											</template>
										</v-tooltip>
									</template>
								</BaseInput>
							</v-col>
							<v-col md="1">
								<BaseInput :label="$t('cbm')" v-model="txtSetCbm2" number :precision="2" >
									<template v-slot:append>
										<v-tooltip bottom>
											<template v-slot:activator="{ on }">
												<v-icon v-on="on" :color="currentTheme" @click="onClick01('set8')">mdi-arrow-down-bold-box</v-icon>
											</template>
										</v-tooltip>
									</template>
								</BaseInput>
							</v-col>
							<v-col md="1">
								<v-row dense class="pt-1">
									&nbsp;&nbsp;<BaseCheckbox :label="$t('use_yn')" true-value="Y" false-value="N" v-model="txtSetUseYN" />&nbsp;&nbsp;<v-icon v-on="on" :color="currentTheme" @click="onClick01('set9')">mdi-arrow-down-bold-box</v-icon>
								</v-row>
							</v-col>
						</v-row> -->
						<v-row dense class="pt-2">
							<DataGridView column-resizing-mode="widget" ref="grdSearch2" :header="headerGrdSearch2" :filterRow="true" select_mode="MultipleHideBox" :auto_load="false" :max_height="heightGrdSearch2" sel_procedure="LG_SEL_CS95010_1_NOCACHE" upd_procedure="LG_UPD_CS95010_1" :filter_paras="[ txtDateFr2, txtDateTo2, txtTruckType, txtPackingType2, txtUseYN ]" :update_paras="['PK', 'PACKING_TYPE','TRUCK_TYPE_ID','TRUCK_TYPE_NM','TRUCK_TYPE_LNM','TRUCK_TYPE_FNM','WEIGHT_CBM','WEIGHT_KG', 'USE_YN', 'APPLY_FR_DT', 'APPLY_TO_DT', 'DESCRIPTION',]" />
						</v-row>
          </BaseTab>
        </BaseTabs>
			</v-col>
		</v-row>
  	<partner-dialog ref="partnerDialog" @callBackData="onReceiveData1" />
    <!-- <free-item-dialog ref="refFreeItemDialog" @callBackData="onReceiveData2"></free-item-dialog> -->

  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>
  <partner-dialog ref="delitoDialog" @callBackData="mappingPartner" />
  <free-item-dialog ref="refFreeItemDialog" @callBackData="callBackFreeItem" />
	</v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import PartnerDialog from '@/components/dialog/CWPartnerDialog';
import DateControlPicker from '@/components/control/DateControl';
import FreeItemDialog from '@/pages/CS/10/CS10040_POP01';
import DatePicker from "@/components/control/DatePicker";
import DataGridView from "@/components/control/DataGridView";

export default {
	layout: "default",
  middleware: "user",

  components: {
		"date-picker": DatePicker,
    'date-control': DateControlPicker,
    'partner-dialog': PartnerDialog,
    'free-item-dialog': FreeItemDialog,
    DataGridView,
    ConfirmDialog,
    AlertDialog
	},
	data: () => ({
		txtSetUseYN:'Y',
		txtUseYN:'Y',
		chk1:1,
		header1: [],
    dataList: {
      lstPackingType2: [],
      lstPackingType1: [],
      lstCompany1: [],
      lstCompany2: [],
      lstBizCenter1: [],
      lstBizCenter2: [],
      lstYesNo1: [],
      lstYesNo2: [],
      lstCurrency01: [],
      lstCurrency02: [],
      lstUOM: [],
      selectList: [],
      selectedDatas: []
    },
    selectedTab: "1",
    CustomerType: "",
    chkCheckAll1: false,

    modelSet: {
      lstColumns: "",
      P_USE_YN: "",
      P_CBM: "",
      P_GROSS_WEIGHT: "",
      P_PACKING_TYPE: "",
      P_DATE_APPLY: "",
      P_REMARK: "",
    },
    modelSearch: {
      txtPartnerName01: "",
      P_TCO_COMPANY_PK: "",
      P_TCO_BUSPLACE_PK: "",
      P_TCO_BUSPARTNER_PK: "",
      P_APPLY_FROM_FR: "",
      P_APPLY_FROM_TO: "",
      P_APPLY_TO_FR: "",
      P_APPLY_TO_TO: "",
      P_TLG_IT_ITEMGRP_PK: "",
      P_ITEM_SEARCH: "",
      P_PACKING_TYPE: "",
      P_USE_YN: ""
    },
    returnRows: 0,
    objClick: "",

    cellDblClickGrdDetail: {},

		txtSetItemGroup:"",
		txtSetItemPK:null,
		txtSetBuspartnerPK:null,
		headerGrdSearch1:"",
		headerGrdSearch2:"",
		txtSetCbm2:"",
		txtSetGrossWeight1:"",
		txtSetCbm1:"",
		txtSetPackingType2:"",
		txtSetPackingType1:"",
		txtSetItemCode:"",
		txtSetItemName:"",
		txtSetTruckType:"",
		txtSetConsignor:"",
		txtDateFr1:"",
		txtDateTo1:"",
		txtDateFr2:"",
		txtDateTo2:"",
		txtConsignor1:"",
		txtConsignor2:"",
		txtItem:"",
		txtTruckType:"",
		txtPackingType2:"",
		txtCbmMin2:"",
		txtCbmMax2:"",
		txtPackingType1:"",
		txtCbm1:"",
		txtGrossWeight1:"",
  }),
	async created() {
		this.dataList.lstYesNo1 = [{ CODE: "", NAME: "" }, { CODE: "Y", NAME: this.$t("yes") }, { CODE: "N", NAME: this.$t("no") }]; 
		this.dataList.lstYesNo2 = [{ CODE: "Y", NAME: this.$t("yes") }, { CODE: "N", NAME: this.$t("no") }]; 
		this.dataList.lstColumns = [
			{ CODE: "PACKING_TYPE", NAME: this.$t("packing_type") }, 
			{ CODE: "CBM", NAME: this.$t("cbm") }, 
			{ CODE: "GROSS_WEIGHT", NAME: this.$t("gross_weight") }, 
			{ CODE: "USE_YN", NAME: this.$t("use_yn") },
			{ CODE: "APPLY_FR_DT", NAME: this.$t("apply_fr_dt") },
			{ CODE: "APPLY_TO_DT", NAME: this.$t("apply_to_dt") },
			{ CODE: "DESCRIPTION", NAME: this.$t("remark") }
		];
    this.SYS_SEL_LIST_COMPANY([this.user.PK]);

    this.CW_LST_CS10040(["ITEMGROUP", "", this.user.PK]);
		this.getDataList()
  },
	computed: {
		cwCommonParam() {
      return {
        ...this.$store.getters["auth/cwCommonParam"]
      }
    },
		filterPara1() {
			return [this.modelSearch.P_TCO_COMPANY_PK, this.modelSearch.P_TCO_BUSPLACE_PK, this.modelSearch.P_TCO_BUSPARTNER_PK, this.modelSearch.P_APPLY_FROM_FR, this.modelSearch.P_APPLY_FROM_TO, this.modelSearch.P_APPLY_TO_FR, this.modelSearch.P_APPLY_TO_TO, this.modelSearch.P_TLG_IT_ITEMGRP_PK, this.modelSearch.P_ITEM_SEARCH, this.modelSearch.P_USE_YN, this.modelSearch.P_PACKING_TYPE]
		},
		user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight - 350;
    },
    heightGrdSearch1() {
			if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.68;
      }
    },
    heightGrdSearch2() {
      if (this.windowHeight <= 768) {
        return this.windowHeight * 0.38;
      } else {
        return this.windowHeight * 0.68;
      }
    },
  },
  watch: {
    chkCheckAll1(value) {
      this.onChangCheckAll(value);
    },
    "modelSet.lstColumns"(val) {
			switch (val) {
				case 'DESCRIPTION':
					this.chk1=6
					break;
				case 'GROSS_WEIGHT':
					this.chk1=5
					break;
				case 'PACKING_TYPE':
					this.chk1=4
					break;
				case 'CBM':
					this.chk1=1
					break;
				case 'USE_YN':
					this.chk1=2
					break;
				case 'APPLY_FR_DT':
				case 'APPLY_TO_DT':
					this.chk1=3
					break;
				default:
					break;
			}
    }
  },
	methods: {
		async getDataList() {
			const dso1 = { type: "list", selpro: "SYS_SEL_SYCO001_COMMON_CODE", para: [1,this.user.TCO_COMPANY_PK,'','LGCOM01'] };
			const res1 = await this._dsoCall(dso1, "select", false);
			if(res1){
				if(res1.length>0){
					this.dataList.lstPackingType1 = res1.filter(item => item.VAL1 == 'ITEM')
					this.dataList.lstPackingType2 = res1.filter(item => item.VAL1 == 'TRUCK')
				}
				this.initHeader()
			}
    },
		onAfterLoad() {
      this.returnRows = this.$refs.grdDetail01.getDataSource().length;
    },

    onClearDeliTo() {
      this.modelSearch.P_TCO_BUSPARTNER_PK = '';
      this.modelSearch.txtPartnerName01 = '';
    },
    mappingPartner(item) {
      if (item) {
        if (this.CustomerType == 'CUSTOMER01') {
          this.modelSearch.P_TCO_BUSPARTNER_PK = item.PK;
          this.modelSearch.txtPartnerName01 = item.PARTNER_ID + " - " + item.PARTNER_NAME;
        }
      }
    },

    onChangCheckAll(value) {
      let updValue1 = (value ? "Y" : "N");
      let arrRowSelected = this.$refs.grdDetail.instance.getSelectedRowsData();
      if (arrRowSelected.length > 0) {
        for (let i = 0; i < arrRowSelected.length; i++) {
          if (this._hasValue(arrRowSelected[i].PK)) {
            let arrIdx = this.dataGrid2.findIndex(e => e.PK == arrRowSelected[i].PK);
            this.dataGrid2[arrIdx]["CONFIRM_YN"] = updValue1;
            this.dataGrid2[arrIdx]._rowstatus = "UPDATE";
          }
        }
      } else {
        for (let i = 0; i < this.dataGrid2.length; i++) {
          this.dataGrid2[i]["CONFIRM_YN"] = updValue1;
          this.dataGrid2[i]._rowstatus = "UPDATE";
        }
      }

    },

    onClickLabel(obj) {
      if (this.isPopYN) {
        return
      }
      switch (obj) {
        case 'CUSTOMER01':
          this.CustomerType = obj;
          this.$refs.delitoDialog.txtExpired_Date_YN = 'Y';
          this.$refs.delitoDialog.dialogIsShow = true;
          break;
      }
    },

    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          this.$refs.grdDetail01.loadData();
          break;
        case "btnAddNew":
          if (!this._hasValue(this.modelSearch.P_TCO_BUSPARTNER_PK) || !this._hasValue(this.modelSearch.P_TCO_BUSPLACE_PK)) {
            this.showNotification("danger", this.$t("pls_choose_consignor_first"), "");
            return;
          }
          this.$refs.refFreeItemDialog.dataGrid1 = [];
          this.$refs.refFreeItemDialog.dataGrid2 = [];
          this.$refs.refFreeItemDialog.P_TCO_BUSPARTNER_PK = this.modelSearch.P_TCO_BUSPARTNER_PK;
          this.$refs.refFreeItemDialog.dialogIsShow = true;
          break;
        case "btnSave":
          this.objClick = "btnSave";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_save")
          );
          break;
        case "btnDelete":
          this.objClick = "btnDelete";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_delete"),
            "warning"
          );
          break;
        case "btnGetSOPrice":
          this.objClick = "btnGetSOPrice";
          this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_to_get_price_from_sale_order")
          );
          break;

        case "btnSetData":
          let updateValue1 = "";
          let colindex1 = this.modelSet.lstColumns;
          switch (this.modelSet.lstColumns) {
						case 'DESCRIPTION':
							updateValue1 = this.modelSet.P_REMARK;
							break;
						case 'PACKING_TYPE':
							updateValue1 = this.modelSet.P_PACKING_TYPE;
							break;
						case 'CBM':
							updateValue1 = this.modelSet.P_CBM;
							break;
						case 'GROSS_WEIGHT':
							updateValue1 = this.modelSet.P_GROSS_WEIGHT;
							break;
						case 'USE_YN':
							updateValue1 = this.modelSet.P_USE_YN;
							break;
						case 'APPLY_FR_DT':
							updateValue1 = this.modelSet.P_DATE_APPLY;
							break
						case 'APPLY_TO_DT':
							updateValue1 = this.modelSet.P_DATE_APPLY;
							break;
						default:
							break;
          }

          let selectRows = this.$refs.grdDetail01.getSelectRowsData().length;
          if (selectRows > 0) {
            for (let i = 0; i < selectRows; i++) {
              let pk = this.$refs.grdDetail01.getSelectRowsData()[i].PK;
              this.$refs.grdDetail01.setCellValue(colindex1, updateValue1, pk);
            }
          }
          break;

        case "btnAgreeCF":
          if (this.objClick == "btnSave") {
            this.$refs.grdDetail01.saveData();
          } else if (this.objClick == "btnDelete") {
            this.$refs.grdDetail01.deleteRows();
          }

          break;
      }
    },

    onChangeField(obj) {
      switch (obj) {
        case "lstCompany1":
          this.LG_SEL_WMS_BIZ([
            this.modelSearch.P_TCO_COMPANY_PK
          ]);
          break;
      }
    },

    callBackFreeItem(objData) {
      if (objData) {
        objData.forEach(item => {
          let insertRow = {};
          insertRow.PK = this._uniqueID();
          if (this._hasValue(this.modelSearch.P_TCO_COMPANY_PK)) {
            insertRow.TCO_COMPANY_PK = this.modelSearch.P_TCO_COMPANY_PK;
          } else {
            insertRow.TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"];
          }
          if (this._hasValue(this.modelSearch.P_TCO_BUSPLACE_PK)) {
            insertRow.TCO_BUSPLACE_PK = this.modelSearch.P_TCO_BUSPLACE_PK;
          } else {
            insertRow.TCO_BUSPLACE_PK = this.dataList.lstBizCenter1[0]["PK"];
          }
          insertRow.PARTNER_NAME = this.modelSearch.txtPartnerName01;
          insertRow.GRP_NM = item.GRP_NM;
          insertRow.ITEM_CODE = item.ITEM_CODE;
          insertRow.ITEM_NAME = item.ITEM_NAME;
          insertRow.EXPIRE_DAYS = 0;
          insertRow.APPLY_FROM_DT = null;
          insertRow.APPLY_TO_DT = null;
          insertRow.ACTIVE_YN = 'Y';
          insertRow.DESCRIPTION = "";
          insertRow.TCO_BUSPARTNER_PK = this.modelSearch.P_TCO_BUSPARTNER_PK;
          insertRow.TLG_IT_ITEM_PK = item.TLG_IT_ITEM_PK;
          this.$refs.grdDetail01.addRowStruct(insertRow);
        });
      }
    },

    /*NOTE: */

    onEndEditGrid(e) {},

    /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param,
      };
      this.dataList.lstCompany1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstCompany1.length > 0) {
        this.modelSearch.P_TCO_COMPANY_PK = this.dataList.lstCompany1[0]["PK"];
      }
      this.onChangeField("lstCompany1");
    },
    /*NOTE: */
    async LG_SEL_WMS_BIZ(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_WMS_BIZ",
        para: _param,
      };
      this.dataList.lstBizCenter1 = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstBizCenter1.length > 0) {
        this.modelSearch.P_TCO_BUSPLACE_PK = this.dataList.lstBizCenter1[0]["PK"];
      }
			this.initHeader()
    },
		async CW_LST_CS10040(_param) {
      const dso = {
        type: "list",
        selpro: "CW_LST_CS10040",
        para: _param
      };
      switch (_param[0]) {
        case "PRICETYPE":
          this.dataList.lstYesNo1 = await this._dsoCall(dso, "select", false);
          this.dataList.lstYesNo2 = [...this.dataList.lstYesNo1];
          this.dataList.lstYesNo1.unshift({ CODE: "", NAME: "All" });
          if (this.dataList.lstYesNo1.length > 0) {
            this.modelSearch.lstYesNo1 = this.dataList.lstYesNo1[0]["CODE"];
          }
          if (this.dataList.lstYesNo2.length > 0) {
            this.modelSet.P_ACTIVE_YN = this.dataList.lstYesNo2[0]["CODE"];
          }
          break;

        case "UOM":
          this.dataList.lstUOM = await this._dsoCall(dso, "select", false);
          if (this.dataList.lstUOM.length > 0) {
            this.modelSet.lstUOM = this.dataList.lstUOM[0]["CODE"];
          }
          break;

        case "CCY":
          this.dataList.lstCurrency01 = await this._dsoCall(dso, "select", false);
          this.dataList.lstCurrency02 = [...this.dataList.lstCurrency01];
          this.dataList.lstCurrency01.unshift({ CODE: "", NAME: "All" });
          this.modelSearch.lstCurrency01 = "";
          if (this.dataList.lstTransType02.length > 0) {
            this.modelSet.lstCurrency02 = this.dataList.lstCurrency02[0]["CODE"];
          }
          break;
        case "COLUMNS":
          this.dataList.lstColumns = await this._dsoCall(dso, "select", false);
          if (this.dataList.lstColumns.length > 0) {
            this.modelSet.lstColumns = this.dataList.lstColumns[0]["CODE"];
          }
          break;
        case "ITEMGROUP":
          this.dataList.lstItemGroup01 = await this._dsoCall(dso, "select", false);
          this.dataList.lstItemGroup01.unshift({
            CODE: "",
            NAME: "All"
          });
          if (this.dataList.lstItemGroup01.length > 0) {
            this.modelSearch.lstItemGroup01 = this.dataList.lstItemGroup01[0]["CODE"];
          }
          break;
      }
    },
		onReceiveData2(arr){
			let obj = arr[0]
			this.txtSetItemName = obj.ITEM_NAME
			this.txtSetItemCode = obj.ITEM_CODE
			this.txtSetItemPK = obj.TLG_IT_ITEM_PK
			this.txtSetItemGroup = obj.ITEMGRP_NAME
		},	
		onReceiveData1(obj){
			this.txtSetConsignor = `${obj.PARTNER_ID} - ${obj.PARTNER_NAME}`
			this.txtSetBuspartnerPK = obj.PK
		},
		initHeader(){
			this.header1 = [
        {dataField: 'TCO_COMPANY_PK',caption: this.$t('company'), allowEditing: false, width: 200, fixed: true,
        	lookup: { dataSource: this.dataList.lstCompany1, displayExpr:'TEXT', valueExpr: 'PK' } 
        }, 
        {dataField: 'TCO_BUSPLACE_PK',caption: this.$t('biz_center'), allowEditing: false, width: 200,
        	lookup: { dataSource: this.dataList.lstBizCenter1, displayExpr:'TEXT', valueExpr: 'PK' } 
        },
        {dataField: 'PARTNER_ID',caption: this.$t('consignor_id'), allowEditing: false, visible: false }, 
        {dataField: 'PARTNER_NAME',caption: this.$t('consignor_name'), allowEditing: false }, 
        {dataField: 'GRP_NM',caption: this.$t('item_group'), allowEditing: false, width: 200 },  
        {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false }, 
        {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },
				{dataField: "PACKING_TYPE", caption: this.$t("packing_type"), width: 120, allowEditing: true, 
					lookup: { dataSource: this.dataList.lstPackingType1, displayExpr: "NAME", valueExpr: "CODE", },
				},
        {dataField: 'CBM',caption: this.$t('cbm'), allowEditing: true,  width: 80, dataType: "number", formatFloat: this.cwCommonParam.CW_F_NUM6, },
        {dataField: 'GROSS_WEIGHT',caption: this.$t('gross_weight'), allowEditing: true,  width: 80, dataType: "number", formatFloat: 2, },
        {dataField: 'USE_YN',caption: this.$t('use_yn'), allowEditing: true, dataType: 'checkbox'},
        {dataField: 'APPLY_FR_DT',caption: this.$t('apply_from_date'), allowEditing: true, width: 100, dataType:'date' },
        {dataField: 'APPLY_TO_DT',caption: this.$t('apply_to_date'), allowEditing: true, width: 100, dataType:'date' },  
        {dataField: 'UPDATE_BY',caption: this.$t('update_by'), allowEditing: true },
        {dataField: 'DESCRIPTION',caption: this.$t('remark'), allowEditing: true },
				{dataField: "PK", caption: this.$t("pk"), allowEditing: false, visible: false,},
				{dataField: "TLG_IT_ITEM_PK", caption: this.$t("tlg_it_item_pk"), allowEditing: false, visible: false,},
				{dataField: "TCO_BUSPARTNER_PK", caption: this.$t("tco_buspartner_pk"), allowEditing: false, visible: false,},
      ]
			this.headerGrdSearch2 = [
				{ dataField: "SEQ", caption: this.$t("no"), width: 120, allowEditing: false, },
				{ dataField: "PACKING_TYPE", caption: this.$t("packing_type"), width: 120, allowEditing: true, 
					lookup: { dataSource: this.dataList.lstPackingType2, displayExpr: "NAME", valueExpr: "CODE", }, 
				},
				{ dataField: "TRUCK_TYPE_ID", caption: this.$t("truck_type_id"), width: 120, allowEditing: true, },
				{ dataField: "TRUCK_TYPE_NM", caption: this.$t("truck_type_nm"), width: 120, allowEditing: true, },
				{ dataField: "TRUCK_TYPE_LNM", caption: this.$t("truck_type_lnm"), width: 120, allowEditing: true, },
				{ dataField: "TRUCK_TYPE_FNM", caption: this.$t("truck_type_fnm"), width: 120, allowEditing: true, },
				{ dataField: "WEIGHT_CBM", caption: this.$t("weight_cbm"), width: 120, allowEditing: true, dataType: "number", formatFloat: this.cwCommonParam.CW_F_NUM6,},
				{ dataField: "WEIGHT_KG", caption: this.$t("weight_kg"), width: 120, allowEditing: true, dataType: "number", formatFloat: this.cwCommonParam.CW_F_NUM6,},
				{ dataField: "USE_YN", caption: this.$t("use_yn"), width: 120, allowEditing: true, dataType: "checkbox",},
				{ dataField: "APPLY_FR_DT", caption: this.$t("apply_fr_dt"), width: 120, allowEditing: true, dataType: "date",},
				{ dataField: "APPLY_TO_DT", caption: this.$t("apply_to_dt"), width: 120, allowEditing: true, dataType: "date",},
				{ dataField: "UPDATE_BY", caption: this.$t("update_by"), width: 120, allowEditing: false, },
				{ dataField: "DESCRIPTION", caption: this.$t("remark"), width: 120, allowEditing: true, },
				{ dataField: "PK", caption: this.$t("pk"), allowEditing: false, visible: false,},
			]
		},
		onSet9(){
			let arr1 = this.$refs.grdSearch2.getSelectRowsData()
			if(arr1.length>0){
				arr1.forEach(ee1 => {
					this.$refs.grdSearch2.setCellValue("USE_YN",this.txtSetUseYN,ee1.UNIQUEID,"UNIQUEID")
				});
			}
		},
		onSet8(){
			let arr1 = this.$refs.grdSearch2.getSelectRowsData()
			if(arr1.length>0){
				arr1.forEach(ee1 => {
					this.$refs.grdSearch2.setCellValue("CBM",this.txtSetCbm2,ee1.UNIQUEID,"UNIQUEID")
				});
			}
		},
		onSet7(){
			let arr1 = this.$refs.grdSearch2.getSelectRowsData()
			if(arr1.length>0){
				arr1.forEach(ee1 => {
					this.$refs.grdSearch2.setCellValue("PACKING_TYPE",this.txtSetPackingType2,ee1.UNIQUEID,"UNIQUEID")
				});
			}
		},
		onSet6(){
			let arr1 = this.$refs.grdSearch2.getSelectRowsData()
			if(arr1.length>0){
				arr1.forEach(ee1 => {
					this.$refs.grdSearch2.setCellValue("TRUCK_TYPE",this.txtSetTruckType,ee1.UNIQUEID,"UNIQUEID")
				});
			}
		},
		onSet5(){
			let arr1 = this.$refs.grdSearch1.getSelectRowsData()
			if(arr1.length>0){
				arr1.forEach(ee1 => {
					this.$refs.grdSearch1.setCellValue("GROSS_WEIGTH",this.txtSetGrossWeight1,ee1.UNIQUEID,"UNIQUEID")
				});
			}
		},
		onSet4(){
			let arr1 = this.$refs.grdSearch1.getSelectRowsData()
			if(arr1.length>0){
				arr1.forEach(ee1 => {
					this.$refs.grdSearch1.setCellValue("CBM",this.txtSetCbm1,ee1.UNIQUEID,"UNIQUEID")
				});
			}
		},
		onSet3(){
			let arr1 = this.$refs.grdSearch1.getSelectRowsData()
			if(arr1.length>0){
				arr1.forEach(ee1 => {
					this.$refs.grdSearch1.setCellValue("PACKING_TYPE",this.txtSetPackingType1,ee1.UNIQUEID,"UNIQUEID")
				});
			}
		},
		onSet2(){
			let arr1 = this.$refs.grdSearch1.getSelectRowsData()
			if(arr1.length>0){
				arr1.forEach(ee1 => {
					this.$refs.grdSearch1.setCellValue("ITEM_GROUP",this.txtSetItemGroup,ee1.UNIQUEID,"UNIQUEID")
					this.$refs.grdSearch1.setCellValue("ITEM_CODE",this.txtSetItemCode,ee1.UNIQUEID,"UNIQUEID")
					this.$refs.grdSearch1.setCellValue("ITEM_NAME",this.txtSetItemName,ee1.UNIQUEID,"UNIQUEID")
					this.$refs.grdSearch1.setCellValue("TLG_IT_ITEM_PK",this.txtSetItemPK,ee1.UNIQUEID,"UNIQUEID")
				});
			}
		},
		onSet1(){
			let arr1 = this.$refs.grdSearch1.getSelectRowsData()
			if(arr1.length>0){
				arr1.forEach(ee1 => {
					this.$refs.grdSearch1.setCellValue("CONSIGNOR",this.txtSetConsignor,ee1.UNIQUEID,"UNIQUEID")
					this.$refs.grdSearch1.setCellValue("TCO_BUSPARTNER_PK",this.txtSetBuspartnerPK,ee1.UNIQUEID,"UNIQUEID")
				});
			}
		},
		onClick01(obj){
			switch (obj) {
				case 'del2':
					this.$refs.grdSearch2.deleteRows()
					break;
				case 'del1':
					this.$refs.grdSearch1.deleteRows()
					break;
				case 'search2':
					this.$refs.grdSearch2.loadData()
					break;
				case 'search1':
					this.$refs.grdSearch1.loadData()
					break;
				case 'save2':
					this.$refs.grdSearch2.saveData()
					break;
				case 'save1':
					this.$refs.grdSearch1.saveData()
					break;
				case 'set9':
					this.onSet9()
					break;
				case 'set8':
					this.onSet8()
					break;
				case 'set7':
					this.onSet7()
					break;
				case 'set6':
					this.onSet6()
					break;
				case 'set5':
					this.onSet5()
					break;
				case 'set4':
					this.onSet4()
					break;
				case 'set3':
					this.onSet3()
					break;
				case 'set2':
					this.onSet2()
					break;
				case 'set1':
					this.onSet1()
					break;
				case 'add1':
					this.$refs.grdSearch1.addRow()
					break;
				case 'add2':
					this.$refs.grdSearch2.addRow()
					break;
				case 'partner':
					this.$refs.partnerDialog.dialogIsShow = true
					break;
				case 'item':
          this.$refs.refFreeItemDialog.dialogIsShow = true;
          this.$refs.refFreeItemDialog.dataGrid1 = [];
          this.$refs.refFreeItemDialog.dataGrid2 = [];
					break;
			
				default:
					break;
			}
		},
		onChangeTab(){

		},
	},
}
</script>

<style>

</style>