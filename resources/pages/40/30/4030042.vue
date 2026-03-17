<template>
  <v-container fluid class="px-0 pt-0">    
    <v-row align="center" justify="space-between" no-gutters  v-show="true" >
       <v-col md="4" class="pa-1 py-0">
          <v-card class="pa-1 py-0" outlined tile :height="heightLeft" >
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="8" class="px-2 py-1">               
                  <BaseInput :label="$t('prod_item')" v-model="txtItemSearch01" />                                                 
              </v-col>            
              <v-col md="4" class="px-2 py-1" align="right">
                 <v-row justify="end" class="mr-1">          
                   <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="isProcessing" @onclick="onSearch('grdUser01')"/>
                 </v-row>   
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="12" class="py-1">
                <DataGridView
                    column-resizing-mode="widget"
                    ref="grdUser01"                   
                    sel_procedure="LG_SEL_4030042"
                    upd_procedure=""
                    select_mode="Single"
                    :auto_load="false"                  
                    :max_height="heightGrdUser"                         
                    @cellClick="onCellCickgrdUser01"

                    :filter_paras="[txtItemSearch01]"                   
                    :update_paras="[]"
                    :header="[  
                      {dataField: 'ITEM_CODE',caption: this.$t('prod_item_code'), allowEditing: false }, 
                      {dataField: 'ITEM_NAME',caption: this.$t('prod_item_name'), allowEditing: false }                                                     
                    ]"                        
                />               
              </v-col>
            </v-row>

            <v-divider class="my-2"></v-divider>
             <v-row align="center" justify="space-between" no-gutters class="pd-0">
              <v-col md="12" class="pt-0"  align="left">
                                    <b>BOM</b>                                                         
                                  </v-col> 
             </v-row>                      
            <v-row align="center" justify="space-between" no-gutters class="pt-0">
              <v-col md="12" class="pt-0">
                <DataGridView
                    column-resizing-mode="widget"
                    ref="grdEntry01"                   
                    sel_procedure="LG_SEL_4030042_1"
                    upd_procedure=""                    
                    select_mode="MultipleHideBox"
                    :auto_load="false"                  
                    :max_height="heightGrdUser * 1.3" 
                    @cellClick="onCellCickgrdEntry01"                         
                  
                    :filter_paras="[txtItemPK]"                   
                    :update_paras="[]"
                    :header="[  
                      {dataField: 'ITEM_CODE',caption: this.$t('mat_item_code'), allowEditing: false }, 
                      {dataField: 'ITEM_NAME',caption: this.$t('mat_item_name'), allowEditing: false },                                                                          
                    ]"                        
                />               
              </v-col>
            </v-row>
            
          </v-card>
        </v-col>
        <v-col md="8" class="pa-1">
          <v-card class="pa-1 py-0" outlined tile :height="heightLeft">
            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="3" class="px-2 py-1">
                <BaseInput :label="$t('item_code')" v-model="txtItemCode01" readonly />
              </v-col>
              <v-col md="4" class="px-2 py-1">
                <BaseInput :label="$t('item_name')" v-model="txtItemName01" readonly />
              </v-col>
              <v-col md="5" class="px-2 py-1" align="right">
                  <v-row justify="end" class="mr-1">          
                  <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="isProcessing" @onclick="onDelete('grdMapp01')" v-show="false" />
                  <BaseButton icon_type="undelete" :btn_text="$t('Un_delete')" :disabled="isProcessing" @onclick="onUnDelete('grdMapp01')" v-show="false"/> 
                  <BaseButton icon_type="save" :btn_text="$t('save')" :disabled="isProcessing" @onclick="onSaveMap('grdMapp01')" v-show="false"/>                                                              
                </v-row> 
              </v-col>
            </v-row>

            <v-row align="center" justify="space-between" no-gutters class="py-1">
              <v-col md="12" class="py-1">
                <DataGridView
                    column-resizing-mode="widget"
                    ref="grdMapp01"                   
                    sel_procedure="LG_SEL_4030042_2"
                    upd_procedure=""
                    select_mode="MultipleHideBox"
                    :auto_load="false"                  
                    :max_height="heightGrdMapp"  
                     @setDataSource="onAfterLoadGrid('grdMapp01')"                       
                    :filter_paras="[txtItemPK]"                   
                    :update_paras="[
                        'PK'
                    ]"
                    :header="[       
                       {dataField: 'SEQ',caption: this.$t('no'), allowEditing: false },              
                       {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false },
                       {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false }, 
                      {dataField: 'SPEC05_NM',caption: this.$t('spec05_name'), allowEditing: false },                                                      
                      {dataField: 'NEED_QTY',caption: this.$t('need_qty'), allowEditing: false, formatFloat: 6 },  
                      {dataField: 'REAL_QTY',caption: this.$t('real_qty'), allowEditing: false, formatFloat: 6 },  
                      {dataField: 'PURCHASE_PRICE',caption: this.$t('purchase_price'), allowEditing: false, formatFloat: 1 },  
                      {dataField: 'PROCESS_PRICE',caption: this.$t('processing_price'), allowEditing: false, formatFloat: 1 }, 
                      {dataField: 'TOTAL',caption: this.$t('total'), allowEditing: false, formatFloat: 1 }, 
                    ]"                     
                />        
               
              </v-col>
            </v-row>
          </v-card>
        </v-col>
     
    </v-row>
  </v-container>  
</template> 

<script>

export default {
  layout: 'default',
  middleware: 'user',

  components: {},

  data: () => ({
    lstCompany: [],
    lstPartnerType: [],
    dsGrdUser: [],
    dsGrdWarehouse: [],
    dsGrdMapping: [],
    
    cboCompany: "",
    cboPartnerType: "",
    txtPartnerSearch: "",

    txtItemSearch01: "",
   

    chkAll: "N",

    txtItemPK: "",   
    PARTNER_SEARCH: "",
    txtItemCode01: "",
    txtItemName01: "",
   
    txtRefresh: 0
  }),

   mounted() {
    this.onResize();
  },

 created() {
    /*TODO: */
    //this.SYS_SEL_LIST_COMPANY([this.user.PK]); 
    //this.getListCodes(); 
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdUser() { return this.windowHeight * 0.3 },
    heightGrdEntry() { return this.windowHeight * 0.3 },
    heightGrdMapp() { return this.windowHeight * 0.75 },
    heightLeft() { return this.windowHeight * 0.85  },    
  },

  watch: {
    
  },
  methods: {
    onCellCickgrdUser01(e) {      
      this.txtItemPK = e.data.PK;
      this.txtItemCode01 = e.data.ITEM_CODE;
      this.txtItemName01 = e.data.ITEM_NAME;
      this.onSearch('grdMapp01');
      this.onSearch('grdEntry01');
    },

    onCellCickgrdEntry01(e)
    {
      this.txtItemPK = e.data.PK;
      this.txtItemCode01 = e.data.ITEM_CODE;
      this.txtItemName01 = e.data.ITEM_NAME;
      this.onSearch('grdMapp01');
    },
    onAfterLoadGrid(pos)
    {    
      switch(pos)
      {
          case'grdMapp01':
            if (this.txtRefresh == 1)
            {
              this.txtRefresh = 0;
              this.$refs.grdEntry01.loadData() ;
            }              
          break;
         
      }
    },
    //============================================
    onSearch(pos)
    {
      switch(pos)
      {
          case'grdUser01':
              this.$refs.grdUser01.loadData() ;
          break;
          case'grdEntry01':
              this.$refs.grdEntry01.loadData() ;
          break; 
          case'grdMapp01':
              this.$refs.grdMapp01.loadData() ;
          break;   
        
      }
    },
    //============================================
    onMSelect(obj)
    {
        let selectRows = 0;
        if(obj=='grdEntry01')
        {
          if (this._hasValue(this.txtItemPK))
          {
              selectRows = this.$refs.grdEntry01.getSelectRowsData().length;
              if (selectRows == 0)
              {
                this.showNotification("danger", this.$t("pls_choose_one_detail_first"), "");
                return;
              }   
              this.$refs.grdEntry01.getSelectRowsData().forEach(item => {
              let insertRow = {}; 
                insertRow.PK = "";             
              insertRow.PARTNER_ID =  item.PARTNER_ID;
              insertRow.PARTNER_NAME =   item.PARTNER_NAME;
                         
              insertRow.TCO_BUSPARTNER_PK = item.PK ;    
              insertRow.TES_USER_PK = this.txtItemPK;  
              this.$refs.grdMapp01.addRowStruct(insertRow);              
            }); 
            this.$refs.grdEntry01.deleteRows3();
          }  
          else
          {
              this.showNotification("danger", this.$t("pls_select_user_first"), "");
          }
        }

   
    },
    //============================================
    
    onDelete(p_obj)
    {
        let selectRows = 0;
        if(p_obj=='grdMapp01')
        {        
              selectRows = this.$refs.grdMapp01.getSelectRowsData().length;
              if (selectRows == 0)
              {               
                return;
              }   
              this.$refs.grdMapp01.getSelectRowsData().forEach(item => {
                if (!this._hasValue(item.PK))
                {
                  let insertRow = {};                     
                  insertRow.PK = item.TCO_BUSPARTNER_PK ;                 
                  insertRow.PARTNER_ID = item.PARTNER_ID;                              
                  insertRow.PARTNER_NAME = item.PARTNER_NAME;                       
                  this.$refs.grdEntry01.addRowStruct(insertRow);  
                }                         
              }); 
              this.$refs.grdMapp01.deleteRows();        
        }
      
    },
    //==================================================
    onUnDelete(p_obj)
    {
        if(p_obj=='grdMapp01')
        {
            this.$refs.grdMapp01.unDeleteRows();
        }
      
    },
    //===============================================
    onSaveMap(p_obj)
    {
        if(p_obj=='grdMapp01')
        {
          if (this._hasValue(this.txtItemPK))
          {
            this.onSave();
          }
          
        }
               
    },  
    async onSave() {
      const dso = {
        type: "process",
        updpro: "LG_UPD_4030042_2",
        para: ['', this.txtItemPK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.showNotification("success","Information",this.$t("save_complete"));   
      }
    },
    //============================================
    async SYS_SEL_LIST_COMPANY(_param) {
      const dso = {
        type: "list",
        selpro: "SYS_SEL_LIST_COMPANY",
        para: _param,
      };
      this.lstCompany = await this._dsoCall(dso, "select", false);
      if (this.lstCompany.length > 0) {
        this.cboCompany = this.lstCompany[0]["PK"];
      }    
    },
    async getListCodes() {
      let lstCommoncode = await this._getCommonCode2( ['CODC0010'],   this.user.TCO_COMPANY_PK  );
      this.lstPartnerType = lstCommoncode[0];
      
      this.lstPartnerType.unshift({ CODE: "", NAME: "All" });  
      
      this.onSearch('grdUser01');
    }

  }
}
</script>
