<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>   
      <v-col md="12">
        <v-card class="pa-2 py-0 rounded" outlined tile>  
          <v-row class="pt-1" align="center" justify="space-between"> 
              <v-col md="4" class="pt-3">
                <BaseSelect
                  :label="$t('company')"
                  v-model="fCompanyPK"
                  :lstData="lstCompany"
                  item-text="TEXT"
                  item-value="PK"
                />
              </v-col>
              <v-col md="4" class="pt-3">
                <BaseSelect
                  :label="$t('biz_center')"
                  v-model="fBizCenterPK"
                  :lstData="lstBiz"
                  item-text="TEXT"
                  item-value="PK"
                />
              </v-col>
              <v-col md="2" class="pt-3"  align="center" >
                <i style="color:red; ">{{$t('rows')}} : {{this.itemsCount}}  </i>
              </v-col>
              <v-col md="2" class="pt-3" align="right" justify="space-between">  
                <v-row justify="center" class="mr-1">
                  <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="masterSearch"/>
                </v-row>                                         
              </v-col>                
          </v-row>

          <v-row class="pt-0" align="center" justify="space-between"> 
            <v-col md="2" class="pt-0">
              <BaseInput v-model="fSLIP_NO" :label="$t('slip_no')" @keyPressEnter="masterSearch" />
            </v-col>         
            <v-col md="2" class="pt-0">
              <BaseDatePicker
                :label="$t('slip_date_from')"
                v-model="fSLIP_DATE_FROM"                
              />
            </v-col>
            <v-col md="2" class="pt-0">
              <BaseDatePicker
                :label="$t('slip_date_to')"
                v-model="fSLIP_DATE_TO"                
              />
            </v-col>
            <v-col md="2" class="pt-0">
              <BaseDatePicker
                :label="$t('mov_plan_date_from')"
                v-model="fMOV_DATE_FROM"                
              />
            </v-col>
            <v-col md="2" class="pt-0">
              <BaseDatePicker
                :label="$t('mov_plan_date_to')"
                v-model="fMOV_DATE_TO"                
              />
            </v-col>
            <v-col md="2" class="pt-0">
              <BaseSelect
                :label="$t('gap')"
                v-model="fGap"
                :lstData="lstGap"
                item-text="NAME"
                item-value="CODE"
                :text_all="$t('all')"
              />
            </v-col>
          </v-row>  
          <v-row class="pt-0" align="center" justify="space-between">
            <v-col md="2" class="pt-0">  
              <BaseInput v-model="fCONSIGNOR" :label="$t('consignor')" @keyPressEnter="masterSearch" />
            </v-col>  
            
            <v-col md="2" class="pt-0">
              <BaseSelect
                :label="$t('from_storage_type')"
                v-model="fFromStorageType"
                :lstData="lstStorageType"
                item-text="NAME"
                item-value="CODE"
                :text_all="$t('all')"
              />
            </v-col>        
            <v-col md="2" class="pt-0">
              <BaseSelect
                :label="$t('to_storage_type')"
                v-model="fToStorageType"
                :lstData="lstStorageType"
                item-text="NAME"
                item-value="CODE"
                :text_all="$t('all')"
              />
            </v-col>    

            <v-col md="2" class="pt-0">
              <BaseSelect
                :label="$t('approve_yn')"
                v-model="fApproveYN"
                :lstData="lstApproveYN"
                item-text="NAME"
                item-value="CODE"
                :text_all="$t('all')"
              />
            </v-col>  
            <v-col md="2" class="pt-0">
              <BaseSelect
                :label="$t('moving_status')"
                v-model="fMoveStatus"
                :lstData="lstMoveStatus"
                item-text="NAME"
                item-value="CODE"
                :text_all="$t('all')"
              />
            </v-col>
            <v-col md="2" class="pt-0">
              <BaseSelect
                :label="$t('inf_status')"
                v-model="fInfStatus"
                :lstData="lstInfStatus"
                item-text="NAME"
                item-value="CODE"
                :text_all="$t('all')"
              />
            </v-col>
          </v-row>
        </v-card>  
      
        <v-row class="pt-1" align="center" justify="space-between">
          <v-col md="12" class="pt-0"> 
            <BaseGridView
              ref="grdMaster"
              :header="headerList.grdMaster"
              sel_procedure="CW_SEL_CS70100_1_NOCACHE"
              :filter_paras="[
                fCompanyPK,
                fBizCenterPK,                
                fSLIP_NO,
                fSLIP_DATE_FROM,
                fSLIP_DATE_TO,                
                fCONSIGNOR,   
                fFromStorageType,
                fToStorageType,
                fMOV_DATE_FROM,
                fMOV_DATE_TO,
                fApproveYN,
                fMoveStatus,
                fGap,
                fInfStatus,
              ]"
              :max_height="limitHeight"
              @is_process="isProcessing = $event"
              @rowCount="onRowCount"
              @cellClick="onCellClickMaster"
            />
          </v-col>
        </v-row>
        <v-row class="pt-1" align="center" justify="space-between">
          <v-col md="12" class="pt-0"> 
            <BaseGridView
              ref="grdDetail"
              :header="headerList.grdDetail"
              sel_procedure="CW_SEL_CS70100_2_NOCACHE"
              :filter_paras="[
                masterPK,
              ]"
              :max_height="limitHeight"
              @is_process="isProcessing = $event"
            />
          </v-col>
        </v-row>
        
      <AlertDialog ref="alertDialog" />
      <ConfirmDialog
        ref="confirmDialog"
        :dialogInfo="[$t('do_you_want_delete')]"
        @onConfirm="onDelete()"
      />
          
      </v-col>
    </v-row>
    
  </v-container> 
</template>
<script>
import AlertDialog from "@/components/dialog/AlertDialog";
import ConfirmDialog from "@/components/dialog/ConfirmDialog";

export default {
  layout: "default",
  middleware: "user",
  components: {
    AlertDialog,
    ConfirmDialog,
  },
  data: () => ({
    headerList:{
      grdMaster: [],
      grdDetail: [],
    },

    lstCompany: [],
    lstBiz: [],
    lstApproveYN: [{CODE: "Y", NAME: "YES"}, {CODE: "N", NAME: "NO"}],
    lstMoveStatus: [],
    lstSlipStatus: [],

    lstStorageType: [],
    lstSlipType: [],
    lstGap: [],
    lstInfStatus: [],

    fGap: null,
    fInfStatus: null,
    fCompanyPK: null,
    fBizCenterPK: null,
    fSLIP_DATE_FROM: null,
    fSLIP_DATE_TO: null,
    fMOV_DATE_FROM: null,
    fMOV_DATE_TO: null,
    fSLIP_NO: null,
    fCONSIGNOR: null,
    fFROM_LOCATION: null,
    fTO_LOCATION: null,
    fRO_NO_DETAIL: null,
    fITEM: null,
    fREMARK: null,
    fApproveYN: null,
    fMoveStatus: null,
    fFromStorageType: null,
    fToStorageType: null,

    lstBiz2: [],

    isNoAllowEdit: false,
    stockStorageName: null,
    stockLocID: null,

    locatoinStorageName: null,
    locatoinLocID: null,

    itemsCount: 0,
    old_mdata: {},

    masterPK: null,
  }),
  
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    limitHeight() {
      return this.windowHeight * 0.7 / 2;
    },
  },

  async created() {
    await this.loadCommentCode();
    await this.initHeaderList();
  },

  watch: {
    fCompanyPK(val) {
      this.loadBizCenterSearch();
    },
  },

  methods: {

    callBackData(obj) {        
        if (obj == 1)
        {
          this.masterSearch();
        }       
    },

    onRowCount(rowCount) {
      this.itemsCount = rowCount;
    },

    async loadBizCenterSearch() {
      this.isProcessing = true;
      let param = [this.fCompanyPK];
      const dso = {
        type: "grid",
        selpro: "LG_SEL_WMS_BIZ",
        para: param,
      };
      this.lstBiz = await this._dsoCall(dso, "select", false);

      this.isProcessing = false;
    },

    masterSearch() {
      this.$refs.grdMaster.loadData();
    },

    detailSearch() {
      this.$refs.grdDetail.loadData();
    },

    onCellClickMaster(data){
      if(data){
        if(data.data) {
          if(this.masterPK != data.data.PK) {
            this.masterPK = data.data.PK;
            this.detailSearch();
          }
        }
      }
    },

    async loadCommentCode() {
      this.isProcessing = true;
      let param = [this.user.PK];
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: param,
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);
      let lstCommoncode = await this._getCommonCode2(
        ["CS0004", "CS0001", "LGIN0220", "CS0021"],
        this.user.TCO_COMPANY_PK
      );
      this.lstSlipStatus = lstCommoncode[0];
      this.lstMoveStatus = lstCommoncode[1];
      this.lstStorageType = lstCommoncode[2];
      this.lstSlipType = lstCommoncode[3];

      
      this.lstGap = [{CODE: 1, NAME: this.$t(">0")}, {CODE: 2, NAME: this.$t("<0")}, {CODE: 3, NAME: this.$t("=0")}];
      this.lstInfStatus = [{CODE: 1, NAME: this.$t("not_yes")}, {CODE: 2, NAME: this.$t("processing")}, {CODE: 3, NAME: this.$t("completed")}];
    },

    async initHeaderList(){
      this.headerList.grdMaster = 
        [
          {
            dataField: 'CONSIGNOR',
            caption: this.$t('consignor'),
            allowEditing: false,
          },   
          {
            dataField: 'SLIP_NO',
            caption: this.$t('slip_no'),
            allowEditing: false
          },
          {
            dataField: 'SLIP_DATE',
            caption: this.$t('slip_date'),
            allowEditing: false,
            type: 'date'
          },
          {
            dataField: 'MOVING_STATUS',
            caption: this.$t('moving_status'),
            allowEditing: false,
          },
          {
            dataField: 'FR_STORAGE_TYPE',
            caption: this.$t('from_storage_type'),
            allowEditing: false,
            lookup: {
              dataSource: this.lstStorageType,
              displayExpr: 'NAME',
              valueExpr: 'CODE',
            },
          },
          {
            dataField: 'INF_STATUS',
            caption: this.$t('inf_status'),
            allowEditing: false,
          },
          {
            dataField: 'DETAIL_STATUS',
            caption: this.$t('detail_status'),
            allowEditing: false,
          },
          {
            dataField: 'REQ_QTY',
            caption: this.$t('req_qty'),
            allowEditing: false,
            type: 'number',
            alignment: 'right'
          },
          {
            dataField: 'REQ_TOTAL_WEIGHT',
            caption: this.$t('req_total_weight'),
            allowEditing: false,
            type: 'number',
            alignment: 'right'
          },
          {
            dataField: 'RESULT_QTY',
            caption: this.$t('result_qty'),
            allowEditing: false,
            type: 'number',
            alignment: 'right'
          },
          {
            dataField: 'RESULT_TOTAL_WEIGHT',
            caption: this.$t('result_total_weight'),
            allowEditing: false,
            type: 'number',
            alignment: 'right'
          },
          {
            dataField: 'GAP_QTY',
            caption: this.$t('gap_qty'),
            allowEditing: false,
            type: 'number',
            alignment: 'right'
          },
          {
            dataField: 'GAP_TOTAL_WEIGHT',
            caption: this.$t('gap_total_weight'),
            allowEditing: false,
            type: 'number',
            alignment: 'right'
          },
        ];
        
      this.headerList.grdDetail = 
        [
          {
            dataField: 'ITEM_CODE',
            caption: this.$t('item_code'),
            allowEditing: false,
          },   
          {
            dataField: 'ITEM_NAME',
            caption: this.$t('item_name'),
            allowEditing: false
          },
          {
            dataField: 'EXPIRE_DATE',
            caption: this.$t('expire_date'),
            allowEditing: false,
            type: 'date'
          },
          {
            dataField: 'LOT_NO',
            caption: this.$t('lot_no'),
            allowEditing: false,
          },
          {
            dataField: 'DETAIL_STATUS',
            caption: this.$t('detail_status'),
            allowEditing: false,
          },
          {
            dataField: 'REQ_QTY',
            caption: this.$t('req_qty'),
            allowEditing: false,
            type: 'number',
            alignment: 'right'
          },
          {
            dataField: 'REQ_TOTAL_WEIGHT',
            caption: this.$t('req_total_weight'),
            allowEditing: false,
            type: 'number',
            alignment: 'right'
          },
          {
            dataField: 'RESULT_QTY',
            caption: this.$t('result_qty'),
            allowEditing: false,
            type: 'number',
            alignment: 'right'
          },
          {
            dataField: 'RESULT_TOTAL_WEIGHT',
            caption: this.$t('result_total_weight'),
            allowEditing: false,
            type: 'number',
            alignment: 'right'
          },
          {
            dataField: 'GAP_QTY',
            caption: this.$t('gap_qty'),
            allowEditing: false,
            type: 'number',
            alignment: 'right'
          },
          {
            dataField: 'GAP_TOTAL_WEIGHT',
            caption: this.$t('gap_total_weight'),
            allowEditing: false,
            type: 'number',
            alignment: 'right'
          },
          {
            dataField: 'GAP_TYPE',
            caption: this.$t('gap_type'),
            allowEditing: false,
          },
        ];
    },
  },
};
</script>
