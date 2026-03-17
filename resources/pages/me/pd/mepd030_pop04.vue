<template>
  <v-dialog id="viewdefect-dialog" max-width="1200" v-model="dialogIsShow">
    <v-card>
      <v-card-title class="headline primary-gradient white--text py-2">
        <span>{{ $t("defect_summary", "common") }}</span>
        <v-spacer></v-spacer>
        <v-icon dark @click="dialogIsShow = false">mdi-close-thick</v-icon>
      </v-card-title>
      <v-container fluid class="pt-0">
        <v-row no-gutters>
          <v-col md="12">
            <!-- Search Panel -->
            <v-row align="center" justify="space-between">
              <v-col md="12">
                    <v-row dense align="center">
                      <v-col md="12" class="d-flex justify-end">
                        <BaseButton icon_type="search" :disabled="isProcessing" @onclick="onSearch" />                        
                      </v-col>
                    </v-row>
              </v-col>
            </v-row>
            <!-- Table -->
            <v-row align="center" justify="center">
              <v-col md="12" class="py-0">
                <DataGridView
                  ref="grdDetail01"
                  select_mode="Single"
                  :max_height="600"
                  @onRowPrepared="onRowPrepared"
                  :header="[ 
                    {
                      dataField: 'DEFECT_ID',
                      caption: this.$t('defect_id'),
                    },
                    {
                      dataField: 'DEFECT_NAME',
                      caption: this.$t('defect_name'),
                      format: this.curLang.DATE_FORMAT,
                    },                   
                    {
                      dataField: 'DISCARD_QTY',
                      caption: this.$t('discard_qty'),
                      dataType: 'number',
                      formatFloat: 0,
                    },
                    {
                      dataField: 'REWORK_QTY',
                      caption: this.$t('rework_qty'),
                      dataType: 'number',
                      formatFloat: 0,
                    },
                    {
                      dataField: 'DEFECT_QTY',
                      caption: this.$t('defect_qty'),
                       dataType: 'number',
                      formatFloat: 0,
                    },                   
                  ]"
                  sel_procedure="MES_SEL_MEPD030_POP04_1_NOCACHE"
                  :filter_paras="[
                    this.lstPK                 
                  ]"                 
                />
              </v-col>
            </v-row>
          </v-col>
        </v-row>
      </v-container>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  name: "pallet-dialog",

  data: () => ({
    dialogIsShow: false,

    lstPK: ""
  }),

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
  },

  watch: {
    dialogIsShow(val) {
      if (val === true) {
         this.$nextTick(() => {
          this.$refs.grdDetail01.loadData();
        });   
        
          
      }
      else {
      }
    },
  },

  methods: {
    async onSearch() {
      this.$refs.grdDetail01.loadData();
    },

    callBackData() {
      this.$emit("callBackData", this.$refs.grdDetail01.selectedDatas[0]);
      this.dialogIsShow = false;
    },
     onRowPrepared(e) {  
       if(e.rowType === "data") {
       if(e.data.ISTOTAL === 1 ) 
        {
          e.rowElement.style.fontWeight = "bold"
          e.rowElement.style.background = "#FFF2CC"; //"#FFECD9";
        }     
      }         
    },
  }
};
</script>
