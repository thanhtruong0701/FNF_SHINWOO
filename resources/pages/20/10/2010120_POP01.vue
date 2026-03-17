<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-dialog id="delivery_plan_generate" max-width="1200" v-model="dialogIsShow"> 
      <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">{{ $t('delivery_plan_generate') }}
         <v-spacer></v-spacer>
         <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
        <v-card-text class="pa-0">
          <v-container>
            <v-row align="center" justify="space-between" no-gutters class="py-1">
                <v-col md="2" class="px-2 py-1" align="right">
                  <BaseInput :label="$t('master_so')" v-model="modelSearch1.P_SO_NO" />   
                </v-col> 
                <v-col md="2" class="px-2 py-1">
                  <BaseDatePicker :label="$t('order_from_date')" v-model="modelSearch1.P_FROM_DT" start />                  
                </v-col>
                <v-col md="2" class="px-2 py-1">
                  <BaseDatePicker :label="$t('order_to_date')" v-model="modelSearch1.P_TO_DT" default />                   
                </v-col>
                <v-col md="2" class="px-2 py-1" align="right">
                  <BaseInput :label="$t('partner')" v-model="modelSearch1.P_PARTNER" />   
                </v-col> 
                <v-col md="4" class="px-2 py-1" align="right">
                  <v-row justify="end" class="mr-1">          
                    <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch"/>
                    <BaseButton icon_type="process" :btn_text="$t('generate')" :disabled="isProcessing" @onclick="onGenerate"/>
                    <BaseButton icon_type="delete" :btn_text="$t('delete_generate')" :disabled="isProcessing" @onclick="onDelete_Generate"/>
                  </v-row>   
                </v-col>                                    
            </v-row>            
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="12" class="py-1">
                <DataGridView
                    column-resizing-mode="widget"
                    ref="grdDetail01"                   
                    sel_procedure="LG_SEL_2010120_POP01_1"
                    upd_procedure=""
                    select_mode="Multiple"
                    :auto_load="false"                  
                    :max_height="heightGrdUser"                         
     
                    :filter_paras="[
                      modelSearch1.P_SO_NO,
                      modelSearch1.P_FROM_DT,
                      modelSearch1.P_TO_DT,                     
                      modelSearch1.P_PARTNER,
                    ]"                   
                    :update_paras="[]"
                    :header="[  
                      {dataField: 'PK',caption: 'so_m_pk', allowEditing: false, visible: false }, 
                      {dataField: 'ORDER_DT',caption: this.$t('order_date'), allowEditing: false, dataType: 'date' },
                      {dataField: 'SLIP_NO',caption: this.$t('order_no'), allowEditing: false }, 
                      {dataField: 'PO_NO',caption: this.$t('po_no'), allowEditing: false },  
                      {dataField: 'PARTNER',caption: this.$t('customer'), allowEditing: false },  
                      {dataField: 'ETD',caption: this.$t('etd_date'), allowEditing: false, dataType: 'date' },                                                         
                      {dataField: 'ETA',caption: this.$t('eta_date'), allowEditing: false, dataType: 'date' },                                                         
                      {dataField: 'GENERATE_YN',caption: this.$t('generate_yn'), allowEditing: false },                                          
                    ]"                        
                />               
              </v-col>
            </v-row>
            <v-divider class="my-2"></v-divider>                   
          </v-container>   
        </v-card-text>
      </v-card>  
    </v-dialog> 
    <alert-dialog ref="alertDialog" />
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
  </v-container>  
</template> 

<script>
import AlertDialog from '@/components/dialog/AlertDialog'
import ConfirmDialog from '@/components/dialog/ConfirmDialog'

export default {
  layout: 'default',
  middleware: 'user',

  components: {
    AlertDialog,
    ConfirmDialog
  },

  data: () => ({
    dialogIsShow: false,
    modelSearch1:
    {
    
      P_FROM_DT: "",
      P_TO_DT: "",
      P_SO_NO: "",
      P_PO_NO: "",
      P_PARTNER: ""    
    },
   
    P_SO_ARRAY_PK: "",
    objClick: "",
    txtQty: 0,
    txtRefresh: 0
  }),

  mounted() {
    this.onResize();   
  },

 created() {
  
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdUser() { return this.windowHeight * 0.7 },  
  },

  watch: {
    dialogIsShow(val)
    {
      if(!val)
      {
        this.$refs.grdDetail01.Clear();
        this.$emit("callBackData", this.isRefresh);
      }
    }
    
  },
  methods: {

     onClickButton(obj){
      
      if (obj == 'btnAgreeCF')
      {        
        if (this.objClick == "GENERATE")
        {
        
          this.onConfirmGenerate();
        }
        else if (this.objClick == "DELETE")
        {
          this.onDeleteGenerate();
        }
        
      }
     },
    async onConfirmGenerate() {
        const dso = {
          type: "process",
          updpro: "LG_PRO_2010120_POP01_2",
          para: [this.P_SO_ARRAY_PK,this.user.THR_ABEMP_PK],
        };
        let row = await this._dsoCall(dso, 'update', false);
        if (row) {  
          this.txtRefresh = 1;      
          this.showNotification("success","Information",this.$t("success"));
          this.onSearch();
        }
    },

    onGenerate() {
      if (this.$refs.grdDetail01.getSelectRowsData().length > 0) {      
          this.P_SO_ARRAY_PK = "";
          for (let i = 0; i < this.$refs.grdDetail01.getSelectRowsData().length; i++ ) {
            if (this.$refs.grdDetail01.getSelectRowsData()[i].GENERATE_YN == 'Y')
            {
              this.showNotification("danger", this.$t("you_can_only_select_order_is_not_make_generate"), "");
              return;
            }
            else
            {
              if (this.P_SO_ARRAY_PK == "") {
                this.P_SO_ARRAY_PK = this.$refs.grdDetail01.getSelectRowsData()[i].PK;
              } else {
                this.P_SO_ARRAY_PK = this.P_SO_ARRAY_PK + "," + this.$refs.grdDetail01.getSelectRowsData()[i].PK;
              } 
            }            
          }  

          if(this.P_SO_ARRAY_PK!="")         
          {
            this.objClick = "GENERATE";
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_generate_1_1"));                
          }    
      }
      else
      {
        
        this.showNotification("danger", this.$t("pls_select_so_detail_first"), "");        
      }      
    },  
    async onDeleteGenerate() {
        const dso = {
          type: "process",
          updpro: "LG_PRO_2010120_POP01_3",
          para: [this.P_SO_ARRAY_PK,this.user.THR_ABEMP_PK],
        };
        let row = await this._dsoCall(dso, 'update', false);
        if (row) {      
          this.txtRefresh = 1;  
          this.showNotification("success","Information",this.$t("success"));
          this.onSearch();
        }
    },

    onDelete_Generate() {
      if (this.$refs.grdDetail01.getSelectRowsData().length > 0) {      
          this.P_SO_ARRAY_PK = "";
          for (let i = 0; i < this.$refs.grdDetail01.getSelectRowsData().length; i++ ) {
            if (this.$refs.grdDetail01.getSelectRowsData()[i].GENERATE_YN == 'N')
            {
              this.showNotification("danger", this.$t("you_can_only_select_order_is_make_generate"), "");
              return;
            }
            else
            {
              if (this.P_SO_ARRAY_PK == "") {
                this.P_SO_ARRAY_PK = this.$refs.grdDetail01.getSelectRowsData()[i].PK;
              } else {
                this.P_SO_ARRAY_PK = this.P_SO_ARRAY_PK + "," + this.$refs.grdDetail01.getSelectRowsData()[i].PK;
              } 
            }            
          }  

          if(this.P_SO_ARRAY_PK!="")         
          {
            this.objClick = "DELETE";
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_to_delete_generate"));                
          }    
      }
      else
      {
        this.showNotification("danger", this.$t("pls_select_so_detail_first"), "");        
      }      
    },


    onAfterLoadGrid(pos)
    {    
      switch(pos)
      {
          case'grdDetail01':
            let rows = this.$refs.grdDetail01.getDataSource().length;
            let total_qty = 0;
            for (var i=0 ; i<rows; i++)
            {
              total_qty = total_qty + Number(this.$refs.grdDetail01.getDataSource()[i].PLAN_QTY);					 
            }

            this.txtQty = total_qty;           
          break;
         
      }
    },
   

    //============================================
    onSearch()
    {
      this.$refs.grdDetail01.loadData() ;
    },
    
    onDelete()
    {
      this.$refs.grdDetail01.deleteRows();              
    },
    //==================================================
    onUnDelete()
    {

        this.$refs.grdDetail01.unDeleteRows();    
    },
    //===============================================
    onSave()
    {
      this.$refs.grdDetail01.saveData();    
    },  

  }
}
</script>
