<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
  <v-dialog id="pop_pb_packing_infor" max-width="1500" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('pop_pb_packing_infor') }}
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-card-text class="pa-0">
        <v-container>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="12">
              <v-card class="pa-2 py-0 rounded" outlined tile>
                <v-row align="center" justify="space-between">
                  <v-col md="4" class="pt-3">
                    <BaseSelect :label="$t('cust_group')" v-model="modelSet.lstCustGrp" :lstData="dataList.lstCustGrp" item-text="NAME" item-value="CODE" :disabled="_hasValue(modelSet.txtCustPK)" />
                  </v-col>
                  <v-col md="2" class="pt-3">
                    <BaseInput v-model="modelSet.txtCustID" :label="$t('customer_id')" readonly>
                    </BaseInput>
                  </v-col>
                  <v-col md="6" class="pt-3">
                    <BaseInput v-model="modelSet.txtCustNM" :label="$t('customer_nm')" readonly>
                      <template v-slot:append>
                        <BaseButton icon_type="reset" onlyIcon :disabled="isProcessing" @onclick="onClearDeliTo" />
                        <BaseButton icon_type="find" onlyIcon :disabled="isProcessing" @onclick="onClickLabel('CUSTOMER01')" />
                      </template>
                    </BaseInput>
                  </v-col>
                </v-row>
                <v-row align="center" justify="space-between">
                  <v-col md="6" class="pt-3">
                    <BaseInput v-model="modelSet.txtDeliLoc" :label="$t('deli_location')" readonly>
                      <template v-slot:append>
                        <BaseButton icon_type="reset" onlyIcon :disabled="isProcessing" @onclick="onClearDeliLoc" />
                        <BaseButton icon_type="find" onlyIcon :disabled="isProcessing" @onclick="onClickLabel('DELILOCATION')" />
                      </template>
                    </BaseInput>
                  </v-col>
                  <v-col md="2" class="pt-3">
                    <BaseSelect :label="$t('deli_by')" v-model="modelSet.lstDeliBy" :lstData="dataList.lstDeliBy" item-text="NAME" item-value="CODE" />
                  </v-col>
                  <v-col md="2" class="pt-3">
                    <BaseSelect :label="$t('packing_group')" v-model="modelSet.lstPackingGroup" :lstData="dataList.lstPackingGroup" item-text="NAME" item-value="CODE" />
                  </v-col>
                  <v-col md="2" class="pt-3">
                    <BaseSelect :label="$t('packing_type')" v-model="modelSet.lstPackingType" :lstData="dataList.lstPackingType" item-text="NAME" item-value="CODE" />
                  </v-col>
                </v-row>
              </v-card>
              <v-card class="pa-2 py-0 rounded" outlined tile>
                <v-row align="center" justify="space-between">
                  <v-col md="4" class="pt-3">
                    <BaseSelect :label="$t('item_group')" v-model="modelSearch.P_ITEMGRP_PK" :lstData="dataList.lstItemGrp" item-text="TEXT" item-value="PK" />
                  </v-col>

                  <v-col md="4" class="pt-3">
                    <BaseInput v-model="modelSearch.P_ITEM" :label="$t('item')" />
                  </v-col>
                  <v-col md="4" class="pt-3">
                    <v-row justify="end" class="mr-1">
                      <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onClickButton('btnSearch')" />
                      <BaseButton icon_type="select" :btn_text="$t('select')" :disabled="isProcessing" @onclick="onClickButton('btnSelect')" />
                    </v-row>
                  </v-col>
                </v-row>

              </v-card>

            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" class="pa-0">
            <v-col cols="3" class="pt-0">
              <DataGridView column-resizing-mode="widget" ref="grdDetail00" sel_procedure="LG_SEL_2000020_POP_1_02" select_mode="MultipleHideBox" :auto_load="false" :max_height="limitHeight" :filter_paras="[ this.modelSet.lstCustGrp , this.modelSearch.P_ITEMGRP_PK, this.modelSearch.P_ITEM ]" 
              :header="header01" />
            </v-col>
            <v-col cols="9" class="pt-0">
              <DataGridView column-resizing-mode="widget" ref="grdDetail01" sel_procedure="LG_SEL_2000020_POP_1_01" select_mode="MultipleHideBox" :auto_load="false" :max_height="limitHeight" :filter_paras="[
                          this.modelSearch.P_ITEMGRP_PK,
                          this.modelSearch.P_ITEM
                      ]" :header="header02" />
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" class="pa-0">
            <v-col cols="12" class="pt-0">
              <DataGridView column-resizing-mode="widget" ref="grdDetail02" sel_procedure="LG_SEL_2000020_POP_1_01" select_mode="MultipleHideBox" :auto_load="false" :max_height="limitHeight" :filter_paras="[
                          this.modelSearch.P_ITEMGRP_PK,
                          this.modelSearch.P_ITEM
                      ]" :header="[    

                    {dataField: 'CUST_GROUP',caption: this.$t('cust_group'), allowEditing: false }, 
                    {dataField: 'PARTNER_NM',caption: this.$t('customer'), allowEditing: false }, 
                    {dataField: 'DELI_BY',caption: this.$t('deli_by'), allowEditing: false, visible:false }, 
                    {dataField: 'DELI_LOC',caption: this.$t('deli_location'), allowEditing: false, visible:false },  
                    {dataField: 'PACKING_GROUP',caption: this.$t('packing_group'), allowEditing: false,
                      lookup: { dataSource: this.dataList.lstPackingGroup, displayExpr:'NAME', valueExpr: 'CODE' } 
                    }, 
                    {dataField: 'PACKING_TYPE',caption: this.$t('packing_type'), allowEditing: false,
                      lookup: { dataSource: this.dataList.lstPackingType, displayExpr:'NAME', valueExpr: 'CODE' } 
                    }, 
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false }, 
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },  
                    {dataField: 'UOM',caption: this.$t('uom'), allowEditing: false }, 

                    {dataField: 'PACKING_QTY_01',caption: this.$t('packing_qty_1'), allowEditing: true, formatFloat:'0' },
                    {dataField: 'PACKING_UOM_01',caption: this.$t('packing_uom_1'), allowEditing: true},
                    {dataField: 'PACKING_QTY_02',caption: this.$t('packing_qty_2'), allowEditing: true, formatFloat:'0' },
                    {dataField: 'PACKING_UOM_02',caption: this.$t('packing_uom_2'), allowEditing: true},

                    {dataField: 'PACKING_SIZE',caption: this.$t('size'), allowEditing: true, visible: false, formatFloat:'2' }, 
                    {dataField: 'CBM',caption: this.$t('cbm'), allowEditing: true, formatFloat:'3'}, 
                    {dataField: 'NET_WEIGHT',caption: this.$t('net_weight'), allowEditing: true, formatFloat:'2'}, 
                    {dataField: 'GROSS_WEIGHT',caption: this.$t('gross_weight'), allowEditing: true, formatFloat:'2'}, 

                    {dataField: 'APPLY_FROM',caption: this.$t('apply_from'), allowEditing: true,     dataType:'date' },                                                                      
                    {dataField: 'APPLY_TO',caption: this.$t('apply_to'), allowEditing: true,     dataType:'date' },  

                    {dataField: 'TLG_IT_ITEM_PK',caption: this.$t('item_pk'), allowEditing: false, visible: false },
                    {dataField: 'TCO_BUSPARTNER_PK',caption: this.$t('TCO_BUSPARTNER_PK'), allowEditing: false, visible: false },
                    {dataField: 'DELI_LOC_PK',caption: this.$t('DELI_LOC_PK'), allowEditing: false, visible: false },
                    {dataField: 'TLG_IT_ITEMGRP_PK',caption: this.$t('TLG_IT_ITEMGRP_PK'), allowEditing: false, visible: false } 

                  ]" />
            </v-col>
          </v-row>
        </v-container>
      </v-card-text>
    </v-card>
  </v-dialog>
  <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  <alert-dialog ref="alertDialog"></alert-dialog>
  <partner-dialog ref="delitoDialog" @callBackData="mappingPartner" />
  <partner-loc-dialog ref="deliLocDialog" @returnPartnerLocInfo="mappingDeliLoc" />

</v-container>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import AlertDialog from "@/components/dialog/AlertDialog";
import PartnerDialog from '@/pages/20/00/2000020_POP_2';

import PartnerLocDialog from "@/components/dialog/PartnerLocDialog";

export default {
  layout: "default",
  middleware: "user",

  components: {
    'partner-loc-dialog': PartnerLocDialog,
    'partner-dialog': PartnerDialog,
    ConfirmDialog,
    AlertDialog
  },
  data: () => ({
    header01: [],
    header02: [],
    dialogIsShow: false,
    dataList: {
      lstCompany1: [],
      lstPackingType: [],
      lstPackingGroup: [],
      lstPackingType: [],
      lstUOM: [],
      lstCustGrp: [],
      lstDeliBy: [],
      lstItemGrp: [],
    },
    selectedTab: "1",
    CustomerType: "",
    chkCheckAll1: false,

    modelSet: {
      lstCustGrp: "",
      txtCustPK: "",
      txtCustID: "",
      txtCustNM: "",
      lstPackingGroup: "",
      lstPackingType: "",
      dtSetDT: "",
      txtDeliLoc: "",
      txtDeliLocPK: "",
      lstDeliBy: ""
    },
    modelSearch: {
      P_ITEMGRP_PK: "",
      P_ITEM: ""
    },
    rowscount: 0,
    objClick: "",

    cellDblClickGrdDetail: {}
  }),
  created() {
    /*TODO: */
    // this.dataList.lstCustGrp = [{CODE:1, NAME: this.$t('customer')}, {CODE: 4, NAME: this.$t('packing_group')}, {CODE: 5, NAME: this.$t('packing_type')}, {CODE: 6, NAME: this.$t('apply_from')}, {CODE: 7, NAME: this.$t('apply_to')}];
    //this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
    this.LG_SEL_2000020_POP_1_LST_01();
    this.getListCodes();
    this.header01 = [ {dataField: 'PARTNER_ID',caption: this.$t('partner_id'), allowEditing: false }, {dataField: 'PARTNER_NAME',caption: this.$t('partner_name'), allowEditing: false } ]
    this.header02 = [
                    {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false }, 
                    {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false },  
                    {dataField: 'UOM',caption: this.$t('uom'), allowEditing: false }, 
                    {dataField: 'PACKING_QTY_01',caption: this.$t('packing_qty_1'), allowEditing: true, formatFloat:'0' },
                    {dataField: 'PACKING_UOM_01',caption: this.$t('packing_uom_1'), allowEditing: true},
                    {dataField: 'PACKING_QTY_02',caption: this.$t('packing_qty_2'), allowEditing: true, formatFloat:'0' },
                    {dataField: 'PACKING_UOM_02',caption: this.$t('packing_uom_2'), allowEditing: true},
                    {dataField: 'PACKING_SIZE',caption: this.$t('size'), allowEditing: true, visible: false, formatFloat:'2' }, 
                    {dataField: 'CBM',caption: this.$t('cbm'), allowEditing: true, formatFloat:'3'}, 
                    {dataField: 'NET_WEIGHT',caption: this.$t('net_weight'), allowEditing: true, formatFloat:'2'}, 
                    {dataField: 'GROSS_WEIGHT',caption: this.$t('gross_weight'), allowEditing: true, formatFloat:'2'}, 
                    {dataField: 'APPLY_FROM',caption: this.$t('apply_from'), allowEditing: true,     dataType:'date' },
                    {dataField: 'APPLY_TO',caption: this.$t('apply_to'), allowEditing: true,     dataType:'date' },   
                  ]
  },

  watch: {
    dialogIsShow(val) {
      if (!val) {
        try {
          this.$refs.grdDetail00.Clear();
          this.$refs.grdDetail01.Clear();
        } catch {

        }
      }
    },
    "modelSet.lstCustGrp"(value) {
      this.$refs.grdDetail00.Clear();
      if (!this._hasValue(this.modelSet.txtCustPK)) {
        this.$refs.grdDetail00.loadData();
      }
    }
  },
  mounted() {

    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight * 0.7;
    }
  },
  methods: {

    mappingDeliLoc(item) {
      if (item) {

        this.modelSet.txtDeliLocPK = item.PK;
        this.modelSet.txtDeliLoc = item.LOC_NM;
      }
    },
    onClearDeliLoc() {
      this.modelSet.txtDeliLocPK = '';
      this.modelSet.txtDeliLoc = '';
    },
    onClearDeliTo() {
      this.modelSet.txtCustPK = '';
      this.modelSet.txtCustID = '';
      this.modelSet.txtCustNM = '';
    },
    mappingPartner(item) {
      if (item) {
        if (this.CustomerType == 'CUSTOMER01') {
          this.modelSet.txtCustPK = item.PK;
          this.modelSet.txtCustID = item.PARTNER_ID;
          this.modelSet.txtCustNM = item.PARTNER_NAME;
          this.modelSet.lstCustGrp = item.CUST_GROUP;
          this.modelSet.txtDeliLocPK = "";
          this.modelSet.txtDeliLoc = "";
        }

      }
    },

    onClickLabel(obj) {
      switch (obj) {
        case 'CUSTOMER01':
          this.CustomerType = obj;
          this.$refs.delitoDialog.dialogIsShow = true;
          break;
        case 'DELILOCATION':
          if (!this._hasValue(this.modelSet.txtCustPK)) {
            this.showNotification("danger", this.$t('please_select_a_customer_first'), "");
            return;
          }
          this.CustomerType = obj;
          this.$refs.deliLocDialog.partnerPK = this.modelSet.txtCustPK;
          this.$refs.deliLocDialog.dialogIsShow = true;
          break;
      }
    },

    onProcess() {
      if (this.$refs.grdDetail01.getSelectRowsData().length == 0) {
        return;
      } else {
        this.$refs.grdDetail02.Clear();

        if (this.$refs.grdDetail00.getDataSource().length == 0) {
          for (var i = 0; i < this.$refs.grdDetail01.getSelectRowsData().length; i++) {

            let insertRow = {};
            insertRow.TCO_BUSPARTNER_PK = this.modelSet.txtCustPK;
            insertRow.PARTNER_NM = this.modelSet.txtCustNM;
            insertRow.CUST_GROUP = this.modelSet.lstCustGrp;
            insertRow.DELI_LOC_PK = this.modelSet.txtDeliLocPK;
            insertRow.DELI_LOC = this.modelSet.txtDeliLoc;
            insertRow.DELI_BY = this.modelSet.lstDeliBy;
            insertRow.PACKING_GROUP = this.modelSet.lstPackingGroup;
            insertRow.PACKING_TYPE = this.modelSet.lstPackingType;

            insertRow.TLG_IT_ITEM_PK = this.$refs.grdDetail01.getSelectRowsData()[i].PK;
            insertRow.ITEM_CODE = this.$refs.grdDetail01.getSelectRowsData()[i].ITEM_CODE;
            insertRow.ITEM_NAME = this.$refs.grdDetail01.getSelectRowsData()[i].ITEM_NAME;
            insertRow.UOM = this.$refs.grdDetail01.getSelectRowsData()[i].UOM;

            insertRow.PACKING_QTY_01 = this.$refs.grdDetail01.getSelectRowsData()[i].PACKING_QTY_01;
            insertRow.PACKING_UOM_01 = this.$refs.grdDetail01.getSelectRowsData()[i].PACKING_UOM_01;
            insertRow.PACKING_QTY_02 = this.$refs.grdDetail01.getSelectRowsData()[i].PACKING_QTY_02;
            insertRow.PACKING_UOM_02 = this.$refs.grdDetail01.getSelectRowsData()[i].PACKING_UOM_02;

            insertRow.PACKING_SIZE = this.$refs.grdDetail01.getSelectRowsData()[i].PACKING_SIZE;
            insertRow.CBM = this.$refs.grdDetail01.getSelectRowsData()[i].CBM;
            insertRow.NET_WEIGHT = this.$refs.grdDetail01.getSelectRowsData()[i].NET_WEIGHT;
            insertRow.GROSS_WEIGHT = this.$refs.grdDetail01.getSelectRowsData()[i].GROSS_WEIGHT;
            insertRow.APPLY_FROM = this.$refs.grdDetail01.getSelectRowsData()[i].APPLY_FROM;
            insertRow.APPLY_TO = this.$refs.grdDetail01.getSelectRowsData()[i].APPLY_TO;

            this.$refs.grdDetail02.addRowStruct(insertRow);

          }
        } else {
          for (var j = 0; j < this.$refs.grdDetail00.getDataSource().length; j++) {
            for (var i = 0; i < this.$refs.grdDetail01.getSelectRowsData().length; i++) {
              let insertRow = {};
              insertRow.TCO_BUSPARTNER_PK = this.$refs.grdDetail00.getDataSource()[j].PK;
              insertRow.PARTNER_NM = this.$refs.grdDetail00.getDataSource()[j].PARTNER_NAME;
              insertRow.CUST_GROUP = this.modelSet.lstCustGrp;
              insertRow.DELI_LOC_PK = this.modelSet.txtDeliLocPK;
              insertRow.DELI_LOC = this.modelSet.txtDeliLoc;
              insertRow.DELI_BY = this.modelSet.lstDeliBy;
              insertRow.PACKING_GROUP = this.modelSet.lstPackingGroup;
              insertRow.PACKING_TYPE = this.modelSet.lstPackingType;

              insertRow.TLG_IT_ITEM_PK = this.$refs.grdDetail01.getSelectRowsData()[i].PK;
              insertRow.ITEM_CODE = this.$refs.grdDetail01.getSelectRowsData()[i].ITEM_CODE;
              insertRow.ITEM_NAME = this.$refs.grdDetail01.getSelectRowsData()[i].ITEM_NAME;
              insertRow.UOM = this.$refs.grdDetail01.getSelectRowsData()[i].UOM;

              insertRow.PACKING_QTY_01 = this.$refs.grdDetail01.getSelectRowsData()[i].PACKING_QTY_01;
              insertRow.PACKING_UOM_01 = this.$refs.grdDetail01.getSelectRowsData()[i].PACKING_UOM_01;
              insertRow.PACKING_QTY_02 = this.$refs.grdDetail01.getSelectRowsData()[i].PACKING_QTY_02;
              insertRow.PACKING_UOM_02 = this.$refs.grdDetail01.getSelectRowsData()[i].PACKING_UOM_02;

              insertRow.PACKING_SIZE = this.$refs.grdDetail01.getSelectRowsData()[i].PACKING_SIZE;
              insertRow.CBM = this.$refs.grdDetail01.getSelectRowsData()[i].CBM;
              insertRow.NET_WEIGHT = this.$refs.grdDetail01.getSelectRowsData()[i].NET_WEIGHT;
              insertRow.GROSS_WEIGHT = this.$refs.grdDetail01.getSelectRowsData()[i].GROSS_WEIGHT;
              insertRow.APPLY_FROM = this.$refs.grdDetail01.getSelectRowsData()[i].APPLY_FROM;
              insertRow.APPLY_TO = this.$refs.grdDetail01.getSelectRowsData()[i].APPLY_TO;

              this.$refs.grdDetail02.addRowStruct(insertRow);
            }
          }
        }
        this.callBackData(this.$refs.grdDetail02.getDataSource());
      }

    },

    onClickButton(obj) {
      switch (obj) {
        case "btnSearch":
          this.$refs.grdDetail01.loadData();
          break;
        case "btnSelect":
          this.onProcess();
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
      //this.onChangeField("lstCompany1");
    },
    /*NOTE: */
    async LG_SEL_2000020_POP_1_LST_01() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_2000020_POP_1_LST_01",
        para: null,
      };
      this.dataList.lstItemGrp = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstItemGrp.length > 0) {
        this.modelSearch.P_ITEMGRP_PK = this.dataList.lstItemGrp[0]["PK"];
      }
      //this.$refs.grdDetail01.loadData(); 
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2(['BPG002', 'BPG005', 'BPG003', 'BPG004'], this.user.TCO_COMPANY_PK);
      this.dataList.lstCustGrp = lstCommoncode[0];
      this.dataList.lstPackingType = [...lstCommoncode[1]];
      this.dataList.lstDeliBy = lstCommoncode[2];
      this.dataList.lstPackingGroup = lstCommoncode[3];

      this.dataList.lstCustGrp.unshift({
        CODE: "",
        NAME: ""
      });
      this.dataList.lstPackingType.unshift({
        CODE: "",
        NAME: ""
      });
      this.dataList.lstPackingGroup.unshift({
        CODE: "",
        NAME: ""
      });
      this.dataList.lstDeliBy.unshift({
        CODE: "",
        NAME: ""
      });
      this.modelSearch.P_PACKING_TYPE = "";

    },

    callBackData(datas) {
      this.$emit("callBackData", datas);
      this.dialogIsShow = false;
    },

  }
};
</script>

<style>
.btn {
  min-width: 100px;
  min-height: 30px;
  max-width: 100px;
  max-height: 30px;
}
</style>
