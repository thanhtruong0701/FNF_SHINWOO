<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
      <v-col md="12" fluid class="pa-1">
        <v-card class="pa-2 py-0" outlined tile>
          <v-row align="center" justify="space-between" no-gutters >
            <v-col md="2" class="pa-1">
              <v-select v-model="modelApprove.TCO_COMPANY_PK" :items="dataList.lstCompany" item-text="TEXT" item-value="PK"  @change="onChangeField('lstCompanySearch01')" :label="$t('company')"
                  placeholder=" " persistent-hint dense hide-details />
            </v-col>
            <v-col md="3" class="pa-1">
              <v-row align="center" justify="space-between" no-gutters >
                <v-col md="5" class="pa-1">
                  <date-picker :inputValue="modelApprove.FROM_DT" :label="$t('from_dt')" @returnValue="modelApprove.FROM_DT = $event" placeholder=" "></date-picker>
                </v-col>
                <v-col md="2" class="pa-1" align="center">
                  ~
                </v-col>
                <v-col md="5" class="pa-1">
                  <date-picker :label="$t('to_dt')" @returnValue="modelApprove.TO_DT = $event" placeholder=" " ></date-picker>
                </v-col>
              </v-row>
            </v-col>
            <v-col md="2" class="pa-1">
              <v-select
                id="lstWHSearch01"
                v-model="modelApprove.TLG_IN_WAREHOUSE_PK"
                :label="$t('warehouse')"
                :items="dataList.lstWarehouseSearch01"
                item-value="PK"
                item-text="TEXT"                
                dense
                hide-details
              />
            </v-col>
            <v-col md="2" class="pa-1">
              <v-text-field clearable dense hide-details :label="$t('slip_no')" v-model="modelApprove.SLIP_NO" placeholder=" " />
            </v-col>            
            <v-col md="1" class="pa-1">
              <v-checkbox dense hide-details class="mt-0" :color="currentTheme" :label="$t('user_yn')" v-model="modelApprove.USER_YN" />
            </v-col>
            <v-col md="1" class="pa-1"  style="text-align:center">
              <i style="color:red; "> {{this.dsGrdApprove.length}} {{$t('records')}}</i>
            </v-col>
            <v-col md="1" class="pa-1" align="right">
              <v-btn icon tile dark :color="currentTheme"  @click="onClickButton('btnSearchApprove')">
                <v-icon>mdi-magnify</v-icon>
              </v-btn>
              <v-btn icon tile color="#29B6F6" @click="onClickButton('btnApprove')" :title="$t('btn_approve')" >
                <v-icon>mdi-check-circle</v-icon>
              </v-btn>
              <v-dialog v-show="isShowGDDialog" max-width="1500">
                <template v-slot:activator="{ on, attrs }">
                  <v-btn icon tile color="success" v-show="false" v-bind="attrs" v-on="MasterPK =='' ? '': on" @click.native="onClickButton('btnViewDetailApprove')" dark>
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
                  <DxPaging :enabled="false"/>
                  <DxSelection mode="multiple"/>
                  <DxColumn data-field="PK" :allow-editing="false" :visible="false" />
                  <DxColumn  data-field="STATUS" :allow-editing="false" :caption="$t('status')" width="80"/>
                  <DxColumn  data-field="SLIP_DATE" :allow-editing="false" :caption="$t('slip_dt')" data-type="date" format="yyyy-MM-dd" width="80"/>
                   <DxColumn  data-field="AP_DATE" :allow-editing="false" :caption="$t('ap_date')" data-type="date" format="yyyy-MM-dd" width="80"/>
                  <DxColumn  data-field="SLIP_NO" :allow-editing="false" :caption="$t('slip_no')"/>                  
                  <DxColumn  data-field="REF_NO" :allow-editing="false" :caption="$t('ref_no')"/>                  
                  <DxColumn  data-field="WH_NAME" :allow-editing="false" :caption="$t('warehouse')" width="200"/>
                  <DxColumn  data-field="PARTNER_NAME" :allow-editing="false" :caption="$t('partner')" width="200"/>
                  <DxColumn  data-field="PL_NM" :allow-editing="false" :caption="$t('pl')" width="160"/>                 
                  <DxColumn  data-field="FULL_NAME" :allow-editing="false" :caption="$t('charger')"/>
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
              <v-select v-model="modelCancel.TCO_COMPANY_PK" :items="dataList.lstCompany" item-text="TEXT" item-value="PK"  @change="onChangeField('lstCompanySearch02')" :label="$t('company')"
                  placeholder=" " persistent-hint dense hide-details />
            </v-col>
            <v-col md="3" class="pa-1">
              <v-row align="center" justify="space-between" no-gutters >
                <v-col md="5" class="pa-1">
                  <date-picker :inputValue="modelCancel.FROM_DT" :label="$t('from_dt')" @returnValue="modelCancel.FROM_DT = $event" placeholder=" " ></date-picker>
                </v-col>
                <v-col md="2" class="pa-1" align="center">
                  ~
                </v-col>
                <v-col md="5" class="pa-1">
                  <date-picker :label="$t('to_dt')" @returnValue="modelCancel.TO_DT = $event" placeholder=" " ></date-picker>
                </v-col>
              </v-row>
            </v-col>
            <v-col md="2" class="pa-1">
               <v-select
                id="lstWHSearch02"
                v-model="modelCancel.TLG_IN_WAREHOUSE_PK"
                :label="$t('warehouse')"
                :items="dataList.lstWarehouseSearch02"
                item-value="PK"
                item-text="TEXT"                
                dense
                hide-details
              />              
            </v-col>
            <v-col md="2" class="pa-1">
              <v-text-field clearable dense hide-details :label="$t('slip_no')" v-model="modelCancel.SLIP_NO" placeholder=" " />
            </v-col>
            <v-col md="1" class="pa-1">
              <v-checkbox dense hide-details class="mt-0" :color="currentTheme" :label="$t('user_yn')" v-model="modelCancel.USER_YN" />
            </v-col>
            <v-col md="1" class="pa-1">
              <i style="color:red; "> {{this.dsGrdCancel.length}} {{$t('records')}}</i>
            </v-col>
            <v-col md="1" class="pa-1" align="right">
              <v-btn icon tile dark :color="currentTheme"  @click="onClickButton('btnSearchCancel')">
                <v-icon>mdi-magnify</v-icon>
              </v-btn>
              <v-btn icon tile color="warning" @click="onClickButton('btnCancel')" :title="$t('btn_cancel')" >
                <v-icon>mdi-cancel</v-icon>
              </v-btn>
              <v-dialog v-model="isShowGDDialog" max-width="1500">
                <template v-slot:activator="{ on, attrs }">
                  <v-btn icon tile color="success" v-show="false" v-bind="attrs" v-on="MasterPK =='' ? '': on" @click.native="onClickButton('btnViewDetailCancel')" dark>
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
                  <DxPaging :enabled="false"/>
                  <DxSelection mode="multiple"/>
                  <DxColumn data-field="PK" :allow-editing="false" :visible="false" />
                  <DxColumn  data-field="STATUS" :allow-editing="false" :caption="$t('status')" width="80"/>
                  <DxColumn  data-field="SLIP_DATE" :allow-editing="false" :caption="$t('slip_dt')" data-type="date" format="yyyy-MM-dd" width="80"/>
                  <DxColumn  data-field="AP_DATE" :allow-editing="false" :caption="$t('ap_date')" data-type="date" format="yyyy-MM-dd" width="80"/>
                  <DxColumn  data-field="SLIP_NO" :allow-editing="false" :caption="$t('slip_no')"/>
                  <DxColumn  data-field="REF_NO" :allow-editing="false" :caption="$t('ref_no')"/>
                  <DxColumn  data-field="WH_NAME" :allow-editing="false" :caption="$t('warehouse')" width="200"/>
                  <DxColumn  data-field="PARTNER_NAME" :allow-editing="false" :caption="$t('partner')" width="200"/>
                  <DxColumn  data-field="PL_NM" :allow-editing="false" :caption="$t('pl')" width="160"/>             
                  <DxColumn  data-field="FULL_NAME" :allow-editing="false" :caption="$t('charger')"/>
                  <DxColumn  data-field="DESCRIPTION" :allow-editing="false" :caption="$t('remark')"/>
                  <DxColumn  data-field="APPROVE_BY" :allow-editing="false" :caption="$t('approve')"/>
                  <DxColumn  data-field="CANCEL_BY" :allow-editing="false" :caption="$t('cancel')"/>
              </DxDataGrid>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
    <v-dialog v-model="isShowGDDialog" max-width="1500">
      <v-card outlined tile v-resize="onResize">
        <v-card-title class="headline primary-gradient white--text py-2">{{ $t('gd_dialog') }}</v-card-title>
        <v-container fluid class="pt-0">
          <GoodsDeliPage ref="refGDDialog"> </GoodsDeliPage>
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
import GoodsDeliPage from '@/pages/50/10/5010020';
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
    GoodsDeliPage,
    'date-picker': DatePicker,
    'alert-dialog': AlertDialog,
    },

  data: () => ({   

    modelApprove: { FROM_DT: "", TO_DT: "", TLG_IN_WAREHOUSE_PK: "", SLIP_NO: "", USER_YN: "Y", TCO_COMPANY_PK: "", LST_PK: ""},

    modelCancel: { FROM_DT: "", TO_DT: "", TLG_IN_WAREHOUSE_PK: "", SLIP_NO: "", USER_YN: "Y", TCO_COMPANY_PK: "", LST_PK: ""},
                

    dataList: { lstCompany: [], lstWarehouseSearch01: [], lstWarehouseSearch02:[]},

    dsGrdApprove:[],
    dsGrdCancel:[],

    isShowGDDialog: false,
    MasterPK: "",

  }),
  mounted() {   
    //this.LG_LST_5030030(["COMPANY",this.user.TCO_COMPANY_PK, this.user.PK]);
    this.SYS_SEL_LIST_COMPANY([this.user.PK]);
    let today = new Date();
    this.modelApprove.FROM_DT = this._plusdate(today,"","d",-7);
    this.modelCancel.FROM_DT = this._plusdate(today,"","d",-7);
    this.modelApprove.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
    this.modelCancel.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
  },

  computed: {
    user() { return this.$store.getters["auth/user"] },   
    heightGridApprove() { return (this.windowHeight-90) * 0.4},
    heightGridCancel() { return (this.windowHeight-90) * 0.4},
  },

  methods: { 
    onClickButton(obj){
      switch(obj){
        case 'btnSearchApprove':
          this.DSO_GRD_5030030_1('select');
          break;
        case 'btnSearchCancel':
          this.DSO_GRD_5030030_2('select');
          break;
        case 'btnApprove':
          this.modelApprove.LST_PK = "";
          var arrRowSelected =  this.$refs.refGrdApprove.instance.getSelectedRowsData();
          for(var i = 0; i < arrRowSelected.length; i++){
            this.modelApprove.LST_PK += arrRowSelected[i].PK + (i<(arrRowSelected.length-1) ? "," : "");
          }
          this.LG_PRO_5030030_1('update');
          break;
        case 'btnCancel':
          this.modelCancel.LST_PK = "";
          var arrRowSelected =  this.$refs.refGrdCancel.instance.getSelectedRowsData();
          for(var i = 0; i < arrRowSelected.length; i++){
            this.modelCancel.LST_PK += arrRowSelected[i].PK + (i<(arrRowSelected.length-1) ? "," : "");
          }
          this.LG_PRO_5030030_2();
          break;
        case 'btnViewDetailApprove':
          return
          this.MasterPK = this.getPKGD('APPROVE');debugger
          if(this.MasterPK != ""){
            this.$refs.refGDDialog.modelMaster.PK = this.MasterPK;
            this.$refs.refGDDialog.isPopup = true;
            this.$refs.refGDDialog.isShowLeft = false;
            this.$refs.refGDDialog.DSO_LG_5010020_1('select');
            this.$refs.refGDDialog.DSO_LG_5010020_2("select");
          }else{
            this.showNotification("warning", "Information", this.$t("please_select_slip_to_view_detail"));
          }
          
          break;
        case 'btnViewDetailCancel':
          return
          this.MasterPK = this.getPKGD('CANCEL');
          if(this.MasterPK != ""){
            this.$refs.refGDDialog.modelMaster.PK = this.MasterPK;
            this.$refs.refGDDialog.isPopup = true;
            this.$refs.refGDDialog.DSO_LG_5010020_1('select');
            this.$refs.refGDDialog.DSO_LG_5010020_2("select");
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
  
    onChangeField(obj) {
      switch (obj) {
        case "lstCompanySearch01":          
          this.LG_SEL_COMPANY_WH_V3_01(["",this.user.PK,"FROM_WH","",this.modelApprove.TCO_COMPANY_PK]);
          break;    
        case "lstCompanySearch02":          
          this.LG_SEL_COMPANY_WH_V3_02(["",this.user.PK,"FROM_WH","",this.modelCancel.TCO_COMPANY_PK]);
          break;  
      }
    },
   
    /*NOTE: */
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param
      };    
      this.dataList.lstCompany = await this._dsoCall(dso, "select", false);
      if (this.dataList.lstCompany.length > 0) {
        this.modelApprove.TCO_COMPANY_PK = this.dataList.lstCompany[0].PK;
        this.modelCancel.TCO_COMPANY_PK = this.dataList.lstCompany[0].PK;
      }
      this.onChangeField("lstCompanySearch01");
      this.onChangeField("lstCompanySearch02");
    },
    /*NOTE: */
    async LG_SEL_COMPANY_WH_V3_01(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_COMPANY_WH_V3",
        para: _param
      };    
          this.dataList.lstWarehouseSearch01 = await this._dsoCall(dso,"select",false);        
          this.dataList.lstWarehouseSearch01.unshift({ PK: "", TEXT: "" });          
           if (this.dataList.lstWarehouseSearch01.length > 0) {
            this.modelApprove.TLG_IN_WAREHOUSE_PK = this.dataList.lstWarehouseSearch01[0].PK;         
          }
    },
     /*NOTE: */
    async LG_SEL_COMPANY_WH_V3_02(_param) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_COMPANY_WH_V3",
        para: _param
      };    
          this.dataList.lstWarehouseSearch02 = await this._dsoCall(dso,"select",false);        
          this.dataList.lstWarehouseSearch02.unshift({ PK: "", TEXT: "" });          
           if (this.dataList.lstWarehouseSearch02.length > 0) {
            this.modelCancel.TLG_IN_WAREHOUSE_PK = this.dataList.lstWarehouseSearch02[0].PK;         
          }
    },
    /*NOTE: */
		async DSO_GRD_5030030_1(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5030030_1',
        para: [this.modelApprove.FROM_DT, this.modelApprove.TO_DT, this.modelApprove.TLG_IN_WAREHOUSE_PK,  this.modelApprove.SLIP_NO, 
              this.user.THR_ABEMP_PK, this.modelApprove.USER_YN ? "Y" : "N", this.modelApprove.TCO_COMPANY_PK, this.user.PK]
      }
      let row = await this._dsoCall(dso, 'select', false);
      if(row){
        this.dsGrdApprove = row;
      }
    },
    /*NOTE: */
		async DSO_GRD_5030030_2(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5030030_2',
        para: [this.modelCancel.FROM_DT, this.modelCancel.TO_DT, this.modelCancel.TLG_IN_WAREHOUSE_PK, this.modelCancel.SLIP_NO, 
              this.user.THR_ABEMP_PK, this.modelCancel.USER_YN ? "Y" : "N", this.modelCancel.TCO_COMPANY_PK, this.user.PK]
      }
      let row = await this._dsoCall(dso, 'select', false);
      if(row){
        this.dsGrdCancel = row;
      }
    },
    async LG_PRO_5030030_1(action = 'update') {
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_5030030_APPROVE',
        para: [this.modelApprove.LST_PK],
      }
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t('success'));
        this.DSO_GRD_5030030_1('select');
        this.DSO_GRD_5030030_2('select');
      }
    },
    async LG_PRO_5030030_2(action = 'update') {
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_5030030_CANCEL',
        para: [this.modelCancel.LST_PK],
      }
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t('success'));            
        this.DSO_GRD_5030030_1('select');
         this.DSO_GRD_5030030_2('select');
      }
       
    },
  }
}
</script>
