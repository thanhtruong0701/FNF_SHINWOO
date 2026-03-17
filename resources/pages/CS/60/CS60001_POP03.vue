<!--
vng-201: PQH 
2020-07-06: Dialog for get data current stock
-->
<template>
<div>
  <v-dialog id="free-item-dialog" max-width="1400" v-model="dialogIsShow">
      <v-card>
        <v-card-title class="headline primary-gradient white--text py-2">
          <span>{{ $t("free_item") }}</span>
          <v-spacer></v-spacer>
          <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
        </v-card-title>
        <v-card-text class="pa-0">
          <v-container>
            <v-row align="center" justify="space-between" no-gutters >
               <v-col md="12" class="pa-2">
                  <v-btn-toggle dense mandatory :color="currentTheme" v-model="toggleForm">
                     <v-btn value="1">{{ $t('Get_Item') }}</v-btn>
                     <v-btn value="2">{{ $t('New_Item') }}</v-btn>      
                   
                  </v-btn-toggle>
             </v-col>
            </v-row>
            <v-row align="center" justify="space-between" no-gutters  v-show="toggleForm === '1'" >
              <v-col md="12" class="pa-2 py-0">
                <v-card class="pa-2 py-2" outlined tile :height="heightLeft" >
                  <v-row dense align="start" justify="center">
                    <v-col md="3" class="pt-0" align="right">
                      <v-select v-model="gw_ItemGrp_PK.value" :label="$t('item_group')" :items="dataList.lstItemGrp" item-value="CODEKEY" item-text="CODEDESC" 
                            placeholder=" "  dense cache-items hide-details />
                    </v-col>
                    <v-col md="3" class="pt-0">
                      <v-text-field :label="$t('item_accnm')" v-model="gw_Item.value" :disabled="gw_Item.disabled" 
                      @keypress.enter="onClickButton('btnSearch')"
                      placeholder=" " clearable dense hide-details  />
                    </v-col>
                    <v-col md="4" class="pt-0">                
                    </v-col>
                    <v-col md="2" class="pt-0" align="right">
                      <v-btn icon tile dark :color="currentTheme"  @click="onClickButton('btnSearch')" :title="$t('btn_search')"
                      :loading="isProcessing"  >
                        <v-icon>mdi-magnify</v-icon>
                      </v-btn>
                    </v-col>
                  </v-row>
                  <v-row dense align="start" justify="center">
                    <v-col cols="12"  class="pt-0">
                      <DxDataGrid column-resizing-mode="widget" ref="grdFreeItemSearch" 
                        :allow-column-resizing="true" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dataGrid1" 
                        :height="limitHeightGrd1" :cache-enabled="false" :no-data-text="$t('no_data', 'common')"
                        :show-borders="true" :show-column-lines="true" :show-row-lines="true" :onRowDblClick="onRowDblClickGrd1">

                        <DxColumn data-field="GRP_NM" :caption="$t('item_group')" 
                                    dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />                  
                        <DxColumn data-field="ITEM_CODE" :caption="$t('item_code')" 
                                    dataType="string" :allow-editing="false" width="100" css-class="cell-align-left" />
                        <DxColumn data-field="ITEM_NAME" :caption="$t('item_accnm')" 
                                    dataType="string" :allow-editing="false" width="200" css-class="cell-align-left" />
                        <DxColumn data-field="UOM" :caption="$t('uom')" 
                                    dataType="string" :allow-editing="false" width="60" css-class="cell-align-left" />
                        <DxColumn data-field="TLG_IT_ITEM_PK" 
                                    dataType="number" :allow-editing="false" :visible="false"/>

                        <DxEditing mode="cell" :allow-updating="true" startEditAction="dblClick" />
                        <DxSelection mode="multiple" show-check-boxes-mode="none" />
                        <DxPaging :enabled="false"/>
                      </DxDataGrid>
                    </v-col>
                  </v-row>
                </v-card>
              </v-col>
            </v-row>   
            <v-row align="center" justify="space-between" no-gutters  v-show="toggleForm === '2'" >
              <v-col md="12" class="pa-1 py-0">
               <v-card class="pa-1 py-0" outlined tile :height="heightLeft" >
                <v-fade-transition hide-on-leave leave-absolute>
                  <f8040010 v-show="dialogIsShow === true"></f8040010>
                </v-fade-transition>                
               </v-card>
              </v-col>            
            </v-row>    
            <v-row align="center" justify="space-between" no-gutters  v-show="toggleForm === '0'" >
              <v-col md="12" class="pa-1 py-0">
               <v-card class="pa-1 py-0" outlined tile :height="heightLeft" >
                  <v-row class="pt-2" align="center" justify="space-between" >
                                <v-col md="3" class="pt-0">
                                  <v-text-field
                                    :label="$t('Item_Code')"
                                    v-model="FROM_ITEM_CODE"
                                    @dblclick="onClickLabel('OLD_ITEM_NM')"
                                    readonly
                                    dense
                                    hide-details
                                  />        
                                </v-col> 
                                <v-col md="7" class="pt-0">
                                  <v-text-field
                                    :label="$t('Item_Name')"
                                    v-model="FROM_ITEM_NAME"
                                    @dblclick="onClickLabel('OLD_ITEM_NM')"
                                    readonly
                                    dense
                                    hide-details
                                  />        
                                </v-col>   
                                <v-col md="2" class="pt-0">
                                  <v-tooltip bottom>
                                    <template v-slot:activator="{ on }">
                                      <v-btn icon tile :color="currentTheme" :disabled="!_hasValue(FROM_ITEM_PK)" @click="onClickButton('btnCoppy')" v-on="on">
                                        <v-icon>mdi-content-copy</v-icon>
                                      </v-btn>
                                    </template>
                                    <span>{{ $t("copy") }}</span>
                                  </v-tooltip>              
                                </v-col>                                  
                  </v-row>

               </v-card>
              </v-col>            
            </v-row>  
          </v-container>
        </v-card-text>
      </v-card>
    </v-dialog>
      <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
      <alert-dialog ref="alertDialog"></alert-dialog>
    </div>
</template>

<script>
import ConfirmDialog from "@/components/dialog/ConfirmDialog";
import CellGridTextField from '@/components/table/CellGridTextField'
import AlertDialog from '@/components/dialog/AlertDialog'
import f8040010 from '@/pages/80/40/8040010'
export default {
  name: 'free-item-dialog',
  components: {  ConfirmDialog, CellGridTextField,  AlertDialog, 'f8040010': f8040010},
  data: () => ({
    toggleForm: "1",
    dialogIsShow: false,
    dataList: {lstItemGrp: [], lstBOMLeaf: []},
    P_TCO_BUSPARTNER_PK: "",  
    FROM_ITEM_PK: "" ,
    FROM_ITEM_CODE: "",
    FROM_ITEM_NAME: "",
    gw_ItemGrp_PK: {value: "", disabled: false},
    gw_Item: {value: "", disabled: false},
    dataGrid1: [],
    dataGrid2: []
  }),
  watch: {
    dialogIsShow(val) {
      if(val === false) {
        this.$emit('onCloseDialog')
      }else{      
        this.toggleForm = "1";
        if(this.dataList.lstItemGrp.length==0){
          this.LG_LST_FREEITEM_DIALOG( ["ITEMGRP",this.user.TCO_COMPANY_PK, this.user.PK,'']);
        }        
        this.dataGrid1 = [];
        this.dataGrid2 = [];
      }
    },
  },
  mounted(){
    
  },
  computed: {
    user() { return this.$store.getters["auth/user"] },
    heightLeft() { return 850 },
    limitHeightGrd1() { return 750 },
    cwCommonParam() {
      return {...this.$store.getters["auth/cwCommonParam"]}
    }
  },
  created() {
    console.log('created - paras Item Info Create 11')  
  },
  methods: {
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          this.$refs.grdFreeItemSearch.instance.deselectAll();
          this.LG_SEL_FREEITEM_DIALOG_1([this.P_TCO_BUSPARTNER_PK, this.gw_ItemGrp_PK.value, this.gw_Item.value]);
          break;
        case 'btnCoppy':
            this.objClick = "btnCoppy";
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_coppy_to_new_item"));
          break;
        case "btnAgreeCF": 
            this.onCoppy();
          break;  
        
      }
    },
    onRowDblClickGrd1(_event){
      this.callBackData(_event.data);     
    },
 
  
    objRowSelected(rowData){
      let rowSelected = {};
      let lstColumn = Object.keys(rowData);
      for(let i = 0; i< lstColumn.length; i++){
        rowSelected[lstColumn[i]] = rowData[lstColumn[i]];
      }
      return rowSelected;
    },
    isExists(rowSelected){
      let rowIdx = this.getPositionRow('GRID_SELECTED', rowSelected);
      if(rowIdx != -1){
        this.$refs.alertDialog.showAlert("error", "Error", "DUPLICATE_DATA");
        return true;
      }
      return false;
    },
    setColorRow(isMarked, idx) {
      if(isMarked){
        this.$refs.grdFreeItemSearch.instance.getRowElement(idx)[0].style.backgroundColor = "#ff5252";
      }else{
        this.$refs.grdFreeItemSearch.instance.getRowElement(idx)[0].style.backgroundColor = "";
      }
    },
    async LG_SEL_FREEITEM_DIALOG_1(_param) {
      const dso = {
        type: 'grid',
        selpro: 'CW_SEL_CS10040_POP01_1',
        para: _param
      }
      this.dataGrid1 = await this._dsoCall(dso, 'select', false);
    },
    hasValueContain(value){
      if(!this._hasValue(value)){
        return "";
      }
      return value;
    },
    callBackData(_data) {
      this.$emit("callBackData", _data);
      this.dialogIsShow = false;
      //this.dataGrid1 = [];
      //this.dataGrid2 = [];
    },
    /*NOTE: */
    async onCoppy(action) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_CS60001_POP03_1",
        para: [this.FROM_ITEM_PK, this.P_TCO_BUSPARTNER_PK],
      };
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.isRefresh = 1;
        this.showNotification("success","Information",this.$t("success"));
        this.onUpdMaster("select");
      }
    },
    async LG_LST_FREEITEM_DIALOG(_param) {
			const dso = {
        type: 'list',
        selpro: 'LG_LST_FREEITEM_DIALOG',
        para: _param
			}
			switch(_param[0]){
        case 'ITEMGRP':
          this.dataList.lstItemGrp = await this._dsoCall(dso, 'select', false);
          this.dataList.lstItemGrp.unshift({CODEKEY: "", CODEDESC: "All"});
          if(this.dataList.lstItemGrp.length>0){
            this.gw_ItemGrp_PK.value = this.dataList.lstItemGrp[0].CODEKEY;
          }
          break;
      }
		},
  }
}
</script>
