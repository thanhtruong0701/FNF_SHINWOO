<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col md="12" fluid class="pa-1">
        <v-card class="pa-2 py-0" outlined tile>
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="2" class="pa-1">
              <v-select v-model="modelApprove.COMPANY" :items="dataList.lstCompany" item-text="CODEDESC" item-value="CODEKEY" :label="$t('company')"
                  placeholder=" " persistent-hint dense hide-details />
            </v-col>
            <v-col md="3" class="pa-1">
              <v-row align="center" justify="space-between" no-gutters >
                <v-col md="6" class="pa-1">
                  <date-picker :inputValue="modelApprove.FROM_DT" :label="$t('from_dt')" @returnValue="modelApprove.FROM_DT = $event" placeholder=" "></date-picker>
                </v-col>
                <v-col md="6" class="pa-1">
                  <date-picker :label="$t('to_dt')" @returnValue="modelApprove.TO_DT = $event" placeholder=" " ></date-picker>
                </v-col>
              </v-row>
            </v-col>
            <v-col md="2" class="pa-1">
              <v-text-field clearable dense hide-details :label="$t('slip_no')" v-model="modelApprove.SLIP_NO" placeholder=" " />
            </v-col>
            <v-col md="2" class="pa-1">
              
            </v-col>
            <v-col md="1" class="pa-1">
              <v-checkbox dense hide-details class="mt-0" :color="currentTheme" :label="$t('user_yn')" v-model="modelApprove.USER_YN" />
            </v-col>
            <v-col md="2" class="pa-1" align="right">
              <v-btn icon tile dark :color="currentTheme"  @click="onClickButton('btnSearchApprove')">
                <v-icon>mdi-magnify</v-icon>
              </v-btn>
              <v-btn icon tile color="#29B6F6" @click="onClickButton('btnApprove')" :title="$t('btn_approve')" >
                <v-icon>mdi-check</v-icon>
              </v-btn>
              <v-dialog v-model="isShowExchangeDialog" max-width="1500">
                <template v-slot:activator="{ on, attrs }">
                  <v-btn icon tile color="success" v-bind="attrs" v-on="MasterPK =='' ? '': on" @click.native="onClickButton('btnViewDetailApprove')" dark>
                    <v-icon>mdi-information-outline</v-icon>
                  </v-btn>
                </template>
              </v-dialog>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="12" class="pa-1">
              <DxDataGrid ref="refGrdApprove" column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dsGrdApprove" 
                :height="heightGridApprove" :row-alternation-enabled="true" :show-borders="true" :show-row-lines="true" 
                @selection-changed="onSelectionChangedGrdApprove">
                  <DxEditing :allow-updating="false" mode="cell" />
                  <DxPaging v-if="dsGrdApprove.length < 500" :page-size="dsGrdApprove.length" />
                  <DxScrolling v-else mode="infinite" />
                  <DxSelection mode="multiple"/>
                  <DxColumn data-field="PK" :allow-editing="false" :visible="false" />
                  <DxColumn  data-field="STATUS" :allow-editing="false" :caption="$t('status')" width="80"/>
                  <DxColumn  data-field="EX_DATE" :allow-editing="false" :caption="$t('ex_dt')" data-type="date" format="yyyy-MM-dd" width="80"/>
                  <DxColumn  data-field="SLIP_NO" :allow-editing="false" :caption="$t('slip_no')"/>
                  <DxColumn  data-field="REF_NO" :allow-editing="false" :caption="$t('ref_no')"/>
                  <DxColumn  data-field="WH_NAME" :allow-editing="false" :caption="$t('wh_name')"/>
                  <DxColumn  data-field="PARTNER_NAME" :allow-editing="false" :caption="$t('partner_name')" width="180"/>
                  <DxColumn  data-field="CHARGER_NM" :allow-editing="false" :caption="$t('charger')"/>
                  <DxColumn  data-field="DESCRIPTION" :allow-editing="false" :caption="$t('remark')"/>
                  <DxColumn  data-field="APPROVE_BY" :allow-editing="false" :caption="$t('approve')"/>
                  <DxColumn  data-field="CANCEL_BY" :allow-editing="false" :caption="$t('cancel')"/>
              </DxDataGrid>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
    <v-row no-gutters>
      <v-col md="12" fluid class="pa-1">
        <v-card class="pa-2 py-0" outlined tile>
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="2" class="pa-1">
              <v-select v-model="modelCancel.COMPANY" :items="dataList.lstCompany" item-text="CODEDESC" item-value="CODEKEY" :label="$t('company')"
                  placeholder=" " persistent-hint dense hide-details />
            </v-col>
            <v-col md="3" class="pa-1">
              <v-row align="center" justify="space-between" no-gutters >
                <v-col md="6" class="pa-1">
                  <date-picker :inputValue="modelCancel.FROM_DT" :label="$t('from_dt')" @returnValue="modelCancel.FROM_DT = $event" placeholder=" " ></date-picker>
                </v-col>
                <v-col md="6" class="pa-1">
                  <date-picker :label="$t('to_dt')" @returnValue="modelCancel.TO_DT = $event" placeholder=" " ></date-picker>
                </v-col>
              </v-row>
            </v-col>
            <v-col md="2" class="pa-1">
              <v-text-field clearable dense hide-details :label="$t('slip_no')" v-model="modelCancel.SLIP_NO" placeholder=" " />
            </v-col>
            <v-col md="2" class="pa-1">
              
            </v-col>
            <v-col md="1" class="pa-1">
              <v-checkbox dense hide-details class="mt-0" :color="currentTheme" :label="$t('user_yn')" v-model="modelCancel.USER_YN" />
            </v-col>
            <v-col md="2" class="pa-1" align="right">
              <v-btn icon tile dark :color="currentTheme"  @click="onClickButton('btnSearchCancel')">
                <v-icon>mdi-magnify</v-icon>
              </v-btn>
              <v-btn icon tile color="warning" @click="onClickButton('btnCancel')" :title="$t('btn_cancel')" >
                <v-icon>mdi-window-close</v-icon>
              </v-btn>
              <v-dialog v-model="isShowExchangeDialog" max-width="1500">
                <template v-slot:activator="{ on, attrs }">
                  <v-btn icon tile color="success" v-bind="attrs" v-on="MasterPK =='' ? '': on" @click.native="onClickButton('btnViewDetailCancel')" dark>
                    <v-icon>mdi-information-outline</v-icon>
                  </v-btn>
                </template>
              </v-dialog>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="12" class="pa-1">
              <DxDataGrid ref="refGrdCancel" column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dsGrdCancel" 
                :height="heightGridCancel" :row-alternation-enabled="true" :show-borders="true" :show-row-lines="true"  
                @selection-changed="onSelectionChangedGrdCancel">
                  <DxEditing :allow-updating="false" mode="cell" />
                  <DxPaging v-if="dsGrdCancel.length < 500" :page-size="dsGrdCancel.length" />
                  <DxScrolling v-else mode="infinite" />
                  <DxSelection mode="multiple"/>
                  <DxColumn data-field="PK" :allow-editing="false" :visible="false" />
                  <DxColumn  data-field="STATUS" :allow-editing="false" :caption="$t('status')" width="80"/>
                  <DxColumn  data-field="EX_DATE" :allow-editing="false" :caption="$t('ex_dt')" data-type="date" format="yyyy-MM-dd" width="80"/>
                  <DxColumn  data-field="SLIP_NO" :allow-editing="false" :caption="$t('slip_no')"/>
                  <DxColumn  data-field="REF_NO" :allow-editing="false" :caption="$t('ref_no')"/>
                  <DxColumn  data-field="WH_NAME" :allow-editing="false" :caption="$t('wh_name')"/>
                  <DxColumn  data-field="PARTNER_NAME" :allow-editing="false" :caption="$t('partner_name')" width="180"/>
                  <DxColumn  data-field="CHARGER_NM" :allow-editing="false" :caption="$t('charger')"/>
                  <DxColumn  data-field="DESCRIPTION" :allow-editing="false" :caption="$t('remark')"/>
                  <DxColumn  data-field="APPROVE_BY" :allow-editing="false" :caption="$t('approve')"/>
                  <DxColumn  data-field="CANCEL_BY" :allow-editing="false" :caption="$t('cancel')"/>
              </DxDataGrid>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
    <v-dialog v-model="isShowExchangeDialog" max-width="1500">
      <v-card outlined tile v-resize="onResize">
        <v-card-title class="headline primary-gradient white--text py-2">{{ $t('stock_exchange_dialog') }}
          <v-spacer></v-spacer>
          <v-icon dark @click="isShowExchangeDialog = false">mdi-close-thick</v-icon>
        </v-card-title>
        <v-container fluid class="pt-0">
          <stock-exchange-dialog ref="refStockExchangeDialog" />
        </v-container>
      </v-card>     
    </v-dialog>
    <alert-dialog ref="alertDialog" />
  </v-container>
</template>
<script>


import { DxSelectBox } from 'devextreme-vue';
import CellGridCheckbox from '@/components/table/CellGridCheckbox';
import DatePicker from '@/components/control/DatePicker';
import AlertDialog from '@/components/dialog/AlertDialog';
import StockExchangeDialog from '@/pages/50/10/5010020';
import {
  DxDataGrid,
  DxColumn,
  DxPaging,
  DxSelection,
  DxFilterRow
} from 'devextreme-vue/data-grid';

var selectedRow = []
var selectedRowCancel = []
export default {
  
  layout: 'default',
  middleware: 'user',
  
  components: { DxSelectBox,
    DxDataGrid,
    DxColumn,
    DxPaging,
    DxSelection,
    DxFilterRow,
    'stock-exchange-dialog': StockExchangeDialog,
    'date-picker': DatePicker,
    'alert-dialog': AlertDialog,
    },

  data: () => ({   

    modelApprove: { FROM_DT: "", TO_DT: "", SLIP_NO: "", USER_YN: "Y", COMPANY: "", LST_PK: ""},

    modelCancel: { FROM_DT: "", TO_DT: "", SLIP_NO: "", USER_YN: "Y", COMPANY: "", LST_PK: ""},
                

    dataList: { lstCompany: []},

    dsGrdApprove:[],
    dsGrdCancel:[],

    isShowExchangeDialog: false,
    MasterPK: "",

  }),
  mounted() {   
    this.LG_LST_5040060(["COMPANY",this.user.TCO_COMPANY_PK, this.user.PK]);


    let today = new Date();
    this.modelApprove.FROM_DT = this._plusdate(today,"","d",-7);
    this.modelCancel.FROM_DT = this._plusdate(today,"","d",-7);
    this.modelApprove.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
    this.modelCancel.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
  },

  computed: {
    user() { return this.$store.getters["auth/user"] },   
    heightGridApprove() { return (this.windowHeight-210) * 0.5},
    heightGridCancel() { return (this.windowHeight-210) * 0.5},
  },

  methods: { 
    onClickButton(obj){
      switch(obj){
        case 'btnSearchApprove':
          this.DSO_GRD_5040060_1('select');
          break;
        case 'btnSearchCancel':
          this.DSO_GRD_5040060_2('select');
          break;
        case 'btnApprove':
          this.modelApprove.LST_PK = "";
          var arrRowSelected =  this.$refs.refGrdApprove.instance.getSelectedRowsData();
          for(var i = 0; i < arrRowSelected.length; i++){
            this.modelApprove.LST_PK += arrRowSelected[i].PK + (i<(arrRowSelected.length-1) ? "," : "");
          }
          this.LG_PRO_5040060_1('update');
          break;
        case 'btnCancel':
          this.modelCancel.LST_PK = "";
          var arrRowSelected =  this.$refs.refGrdCancel.instance.getSelectedRowsData();
          for(var i = 0; i < arrRowSelected.length; i++){
            this.modelCancel.LST_PK += arrRowSelected[i].PK + (i<(arrRowSelected.length-1) ? "," : "");
          }
          this.LG_PRO_5040060_2();
          break;
        case 'btnViewDetailApprove':
          this.MasterPK = this.getPKGD('APPROVE');
          if(this.MasterPK != ""){
            this.$refs.refStockExchangeDialog.modelMaster.PK = this.MasterPK;
            this.$refs.refStockExchangeDialog.isPopup = true;
            this.$refs.refStockExchangeDialog.isShowLeft = false;
            this.$refs.refStockExchangeDialog.DSO_LG_5040055_1('select');
            this.$refs.refStockExchangeDialog.DSO_LG_5040055_2("select");
          }else{
            this.showNotification("warning", "Information", this.$t("please_select_slip_to_view_detail"));
          }
          
          break;
        case 'btnViewDetailCancel':
          this.MasterPK = this.getPKGD('CANCEL');
          if(this.MasterPK != ""){
            this.$refs.refStockExchangeDialog.modelMaster.PK = this.MasterPK;
            this.$refs.refStockExchangeDialog.isPopup = true;
            this.$refs.refStockExchangeDialog.isShowLeft = false;
            this.$refs.refStockExchangeDialog.DSO_LG_5040055_1('select');
            this.$refs.refStockExchangeDialog.DSO_LG_5040055_2("select");
          }else{
            this.showNotification("warning", "Information", this.$t("please_select_slip_to_view_detail"));
          }
          
          break;
      }
    },
    onSelectionChangedGrdApprove(e){
      this.MasterPK = e.selectedRowsData.length >0 ? e.selectedRowsData[0].PK : "";
    },
    onSelectionChangedGrdCancel(e){
      this.MasterPK = e.selectedRowsData.length >0 ? e.selectedRowsData[0].PK : "";
    },
    getPKGD(obj){
      switch(obj){
        case 'APPROVE':
          var arrRowSelected =  this.$refs.refGrdApprove.instance.getSelectedRowsData();
          if(arrRowSelected.length>0){
            return arrRowSelected[0].PK;
          }
          break;
        case 'CANCEL':
          var arrRowSelected =  this.$refs.refGrdCancel.instance.getSelectedRowsData();
          if(arrRowSelected.length>0){
            return arrRowSelected[0].PK;
          }
          break;
      }
      return "";
    },
    async LG_LST_5040060(_param) {
			const dso = {
        type: 'list',
        selpro: 'LG_LST_5040060',
        para: _param
			}
			switch(_param[0]){
        case "COMPANY":
          this.dataList.lstCompany = await this._dsoCall(dso, 'select', false);
          this.modelApprove.COMPANY = this.dataList.lstCompany[0].CODEKEY;
          this.modelCancel.COMPANY = this.dataList.lstCompany[0].CODEKEY;
        break;
      }
    },
    
    /*NOTE: */
		async DSO_GRD_5040060_1(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5040060_1',
        para: [this.modelApprove.FROM_DT, this.modelApprove.TO_DT, this.modelApprove.SLIP_NO, 
              this.user.THR_ABEMP_PK, this.modelApprove.USER_YN ? "Y" : "N", this.modelApprove.COMPANY, this.user.PK]
      }
      let row = await this._dsoCall(dso, 'select', false);
      if(row){
        this.dsGrdApprove = row;
      }
    },
    /*NOTE: */
		async DSO_GRD_5040060_2(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5040060_2',
        para: [this.modelCancel.FROM_DT, this.modelCancel.TO_DT, this.modelCancel.SLIP_NO, 
              this.user.THR_ABEMP_PK, this.modelCancel.USER_YN ? "Y" : "N", this.modelCancel.COMPANY, this.user.PK]
      }
      let row = await this._dsoCall(dso, 'select', false);
      if(row){
        this.dsGrdCancel = row;
      }
    },
    async LG_PRO_5040060_1(action = 'update') {
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_5040060_APPROVE',
        para: [this.modelApprove.LST_PK, this.user.THR_ABEMP_PK],
      }
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t('success'));
      }
    },
    async LG_PRO_5040060_2(action = 'update') {
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_5040060_2',
        para: [this.modelCancel.LST_PK, this.user.THR_ABEMP_PK],
      }
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t('success'));
      }
    },
  }
}
</script>
